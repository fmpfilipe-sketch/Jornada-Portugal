const store = require('./_store');
const { send, readBody, VOTER_RE } = require('./_util');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return send(res, 405, { error: 'POST' });
  try {
    const b = await readBody(req);
    const v = String(b.v || '');
    if (!VOTER_RE.test(v)) return send(res, 400, { error: 'voter' });
    await store.ping(v);
    send(res, 200, { ok: true });
  } catch (e) {
    send(res, 500, { error: String(e.message || e) });
  }
};
