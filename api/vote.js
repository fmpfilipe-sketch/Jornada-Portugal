const store = require('./_store');
const { TALK, send, readBody, VOTER_RE } = require('./_util');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return send(res, 405, { error: 'POST' });
  try {
    const b = await readBody(req);
    const q = String(b.q || ''), o = String(b.o || ''), v = String(b.v || '');
    if (!VOTER_RE.test(v)) return send(res, 400, { error: 'voter' });
    const st = await store.getState();
    const slide = TALK.slides[st.slide];
    if (!slide || slide.type !== 'vote' || slide.q !== q) return send(res, 409, { error: 'not_current' });
    if (st.phase !== 'open') return send(res, 409, { error: 'closed' });
    if (!slide.options.some(x => x.id === o)) return send(res, 400, { error: 'option' });
    await store.vote(q, v, o);
    send(res, 200, { ok: true });
  } catch (e) {
    send(res, 500, { error: String(e.message || e) });
  }
};
