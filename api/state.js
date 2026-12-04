const store = require('./_store');
const { send, query, qidsFor } = require('./_util');

module.exports = async (req, res) => {
  try {
    const fresh = !!query(req).fresh;
    const st = await store.getState();
    const [counts, online] = await Promise.all([store.counts(qidsFor(st.slide)), store.online()]);
    // O público lê sempre o mesmo URL; a CDN do Vercel guarda a resposta 1 s,
    // por isso a base de dados recebe ~1 pedido/s seja qual for o tamanho da sala.
    send(res, 200, { ...st, counts, online, backend: store.kind },
      fresh ? 'no-store' : 'public, max-age=0, s-maxage=1, stale-while-revalidate=1');
  } catch (e) {
    send(res, 500, { error: String(e.message || e) });
  }
};
