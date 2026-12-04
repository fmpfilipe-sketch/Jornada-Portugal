// Armazenamento partilhado. No Vercel usa Upstash Redis (REST, sem dependências).
// Sem variáveis de ambiente, usa memória (serve para o servidor local server.js).
const TALK = require('../assets/talk.js');

const URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
const P = 'talk:' + TALK.id + ':';
const ONLINE_WINDOW = 30000; // ms

function defaultState() { return { slide: 0, phase: 'none', rev: 1, t: Date.now() }; }

async function redis(cmds) {
  const r = await fetch(URL.replace(/\/$/, '') + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmds)
  });
  if (!r.ok) throw new Error('Redis HTTP ' + r.status);
  const j = await r.json();
  return j.map(x => { if (x.error) throw new Error(x.error); return x.result; });
}
function flatToObj(arr) {
  const o = {};
  if (Array.isArray(arr)) for (let i = 0; i < arr.length; i += 2) o[arr[i]] = Number(arr[i + 1]) || 0;
  else if (arr && typeof arr === 'object') for (const k in arr) o[k] = Number(arr[k]) || 0;
  return o;
}

const redisStore = {
  kind: 'redis',
  async getState() {
    const [s] = await redis([['GET', P + 'state']]);
    try { return s ? JSON.parse(s) : defaultState(); } catch (e) { return defaultState(); }
  },
  async setState(st) {
    st.t = Date.now();
    await redis([['SET', P + 'state', JSON.stringify(st)]]);
    return st;
  },
  async vote(q, voter, opt) {
    const [prev] = await redis([['HGET', P + 'v:' + q, voter]]);
    if (prev === opt) return;
    const cmds = [['HSET', P + 'v:' + q, voter, opt], ['HINCRBY', P + 'c:' + q, opt, 1]];
    if (prev) cmds.push(['HINCRBY', P + 'c:' + q, prev, -1]);
    await redis(cmds);
  },
  async counts(qids) {
    if (!qids.length) return {};
    const res = await redis(qids.map(q => ['HGETALL', P + 'c:' + q]));
    const out = {};
    qids.forEach((q, i) => { out[q] = flatToObj(res[i]); });
    return out;
  },
  async reset(qids) {
    if (!qids.length) return;
    const cmds = [];
    qids.forEach(q => { cmds.push(['DEL', P + 'v:' + q]); cmds.push(['DEL', P + 'c:' + q]); });
    await redis(cmds);
  },
  async ping(voter) {
    const now = Date.now();
    await redis([['ZADD', P + 'online', now, voter], ['ZREMRANGEBYSCORE', P + 'online', 0, now - ONLINE_WINDOW]]);
  },
  async online() {
    const [n] = await redis([['ZCOUNT', P + 'online', Date.now() - ONLINE_WINDOW, '+inf']]);
    return Number(n) || 0;
  }
};

const mem = global.__mateoMem || (global.__mateoMem = { state: defaultState(), votes: {}, counts: {}, online: {} });
const memoryStore = {
  kind: 'memory',
  async getState() { return Object.assign({}, mem.state); },
  async setState(st) { st.t = Date.now(); mem.state = Object.assign({}, st); return st; },
  async vote(q, voter, opt) {
    const v = mem.votes[q] || (mem.votes[q] = {});
    const c = mem.counts[q] || (mem.counts[q] = {});
    const prev = v[voter];
    if (prev === opt) return;
    v[voter] = opt;
    c[opt] = (c[opt] || 0) + 1;
    if (prev) c[prev] = (c[prev] || 0) - 1;
  },
  async counts(qids) { const o = {}; qids.forEach(q => { o[q] = Object.assign({}, mem.counts[q] || {}); }); return o; },
  async reset(qids) { qids.forEach(q => { delete mem.votes[q]; delete mem.counts[q]; }); },
  async ping(voter) { mem.online[voter] = Date.now(); },
  async online() {
    const lim = Date.now() - ONLINE_WINDOW; let n = 0;
    for (const k in mem.online) { if (mem.online[k] >= lim) n++; else delete mem.online[k]; }
    return n;
  }
};

module.exports = (URL && TOKEN) ? redisStore : memoryStore;
