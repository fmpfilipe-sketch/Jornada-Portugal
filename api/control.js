const crypto = require('crypto');
const store = require('./_store');
const { TALK, send, readBody, qidsFor, phaseFor } = require('./_util');

function keyOk(given) {
  const real = process.env.PRESENTER_KEY || (store.kind === 'memory' ? '1234' : '');
  if (!real) return false;
  const a = Buffer.from(String(given || '')), b = Buffer.from(real);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return send(res, 405, { error: 'POST' });
  try {
    const b = await readBody(req);
    if (!keyOk(req.headers['x-key'] || b.key)) return send(res, 401, { error: 'key' });
    const st = await store.getState();
    const last = TALK.slides.length - 1;
    const cur = TALK.slides[st.slide] || {};
    let changed = true;

    switch (b.action) {
      case 'check': changed = false; break;
      case 'next':
        if (cur.type === 'vote' && st.phase === 'open') st.phase = 'reveal';
        else if (st.slide < last) { st.slide++; st.phase = phaseFor(st.slide, 1); }
        else changed = false;
        break;
      case 'prev':
        if (cur.type === 'vote' && st.phase === 'reveal') st.phase = 'open';
        else if (st.slide > 0) { st.slide--; st.phase = phaseFor(st.slide, -1); }
        else changed = false;
        break;
      case 'goto': {
        const n = Math.max(0, Math.min(last, parseInt(b.slide, 10) || 0));
        st.slide = n; st.phase = phaseFor(n, 1);
        break;
      }
      case 'open': if (cur.type === 'vote') st.phase = 'open'; break;
      case 'reveal': if (cur.type === 'vote') st.phase = 'reveal'; break;
      case 'reset': await store.reset(qidsFor(st.slide)); if (cur.type === 'vote') st.phase = 'open'; break;
      case 'resetAll': {
        const all = TALK.slides.filter(s => s.type === 'vote').map(s => s.q);
        await store.reset(all);
        st.slide = 0; st.phase = 'none';
        break;
      }
      default: return send(res, 400, { error: 'action' });
    }
    if (changed) { st.rev = (st.rev || 0) + 1; await store.setState(st); }
    send(res, 200, { ok: true, state: st, backend: store.kind });
  } catch (e) {
    send(res, 500, { error: String(e.message || e) });
  }
};
