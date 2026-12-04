/* Ligação à API. */
(function (root) {
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  function ssGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function ssSet(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { } }

  let voter = lsGet('mateo.voter');
  if (!voter || !/^[a-z0-9]{8,40}$/.test(voter)) {
    voter = (Math.random().toString(36).slice(2) + Date.now().toString(36) + Math.random().toString(36).slice(2)).replace(/[^a-z0-9]/g, '').slice(0, 24);
    lsSet('mateo.voter', voter);
  }

  async function json(url, opts) {
    const r = await fetch(url, opts);
    let j = {};
    try { j = await r.json(); } catch (e) { }
    if (!r.ok) { const err = new Error(j.error || ('HTTP ' + r.status)); err.status = r.status; throw err; }
    return j;
  }
  const post = (url, body, headers) => json(url, { method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json' }, headers || {}), body: JSON.stringify(body) });

  root.NET = {
    voter, lsGet, lsSet, ssGet, ssSet,
    state: (fresh) => json(fresh ? '/api/state?fresh=1&t=' + Date.now() : '/api/state', { cache: fresh ? 'no-store' : 'default' }),
    vote: (q, o) => post('/api/vote', { q, o, v: voter }),
    ping: () => post('/api/ping', { v: voter }),
    control: (key, action, extra) => post('/api/control', Object.assign({ action }, extra || {}), { 'x-key': key })
  };
})(window);
