const TALK = require('../assets/talk.js');

function send(res, code, obj, cache) {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', cache || 'no-store');
  res.end(JSON.stringify(obj));
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch (e) { return {}; } }
  return new Promise(resolve => {
    let d = '';
    req.on('data', c => { d += c; if (d.length > 1e4) req.destroy(); });
    req.on('end', () => { try { resolve(JSON.parse(d || '{}')); } catch (e) { resolve({}); } });
    req.on('error', () => resolve({}));
  });
}

function query(req) {
  if (req.query) return req.query;
  const u = new URL(req.url, 'http://x');
  return Object.fromEntries(u.searchParams);
}

// perguntas cujas contagens interessam num diapositivo
function qidsFor(i) {
  const s = TALK.slides[i];
  if (!s) return [];
  if (s.type === 'vote') return [s.q];
  if (s.type === 'compare') return s.compare.slice();
  return [];
}

function phaseFor(i, dir) {
  const s = TALK.slides[i];
  if (!s || s.type !== 'vote') return 'none';
  return dir < 0 ? 'reveal' : 'open';
}

const VOTER_RE = /^[a-z0-9]{8,40}$/;

module.exports = { TALK, send, readBody, query, qidsFor, phaseFor, VOTER_RE };
