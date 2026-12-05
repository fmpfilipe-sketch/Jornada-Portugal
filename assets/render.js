/* Desenho dos diapositivos: palco (1600x900) e telemóvel. */
(function (root) {
  const C = root.CHARS;

  const WHO = {
    agencia: { name: 'Don Garantizado', role: { pt: 'Agência no Equador', es: 'Agencia en Ecuador' }, tag: { pt: 'Conselho da agência', es: 'Consejo de la agencia' }, draw: () => C.agencia() },
    ia: { name: 'ChatBot', role: { pt: 'Inteligência artificial', es: 'Inteligencia artificial' }, tag: { pt: 'Resposta da IA', es: 'Respuesta de la IA' }, draw: () => C.ia() },
    ep: { name: 'Inês', role: { pt: 'Estudar Portugal · Lisboa', es: 'Estudar Portugal · Lisboa' }, tag: { pt: 'Estudar Portugal', es: 'Estudar Portugal' }, draw: (m) => C.ep(m) }
  };
  const UI = {
    pt: { newRound: 'Novo Cenário', reflect: 'Para pensar', round: 'Ronda', votes: 'votos', vote1: 'voto', open: 'Votação aberta', closed: 'Resultados', right: 'Resposta certa', phoneVote: 'Vota no telemóvel', join: 'Participa em', waiting: 'A apresentação vai começar. Deixa esta página aberta.', yourVote: 'O teu voto ficou registado. Podes mudar até a votação fechar.', tapVote: 'Toca numa opção para votar', resultsSoon: 'Olha para o ecrã: os resultados estão a aparecer.', youChose: 'Escolheste', saidBy: 'Disse' },
    es: { newRound: 'Nuevo Escenario', reflect: 'Para pensar', round: 'Ronda', votes: 'votos', vote1: 'voto', open: 'Votación abierta', closed: 'Resultados', right: 'Respuesta correcta', phoneVote: 'Vota en tu celular', join: 'Participa en', waiting: 'La presentación va a empezar. Deja esta página abierta.', yourVote: 'Tu voto quedó registrado. Puedes cambiarlo hasta que se cierre la votación.', tapVote: 'Toca una opción para votar', resultsSoon: 'Mira la pantalla: los resultados están apareciendo.', youChose: 'Elegiste', saidBy: 'Lo dijo' }
  };

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function tally(counts, q, options) {
    const c = (counts && counts[q]) || {};
    let total = 0;
    options.forEach(o => { total += Math.max(0, c[o.id] || 0); });
    return { c, total, pct: id => total ? Math.round(100 * Math.max(0, c[id] || 0) / total) : 0, n: id => Math.max(0, c[id] || 0) };
  }

  function caption(slide) {
    const e = slide.es || {};
    if (slide.type === 'say' || slide.type === 'scene' || slide.type === 'cast') return e.text;
    if (slide.type === 'compare') return e.title;
    if (slide.type === 'lesson') return e.title;
    return e.title;
  }

  function optionRows(slide, st, counts, lang, mode, myVote) {
    const t = tally(counts, slide.q, slide.options);
    const reveal = st.phase === 'reveal';
    const quiz = slide.kind === 'quiz';
    return slide.options.map(o => {
      const isRight = quiz && reveal && o.id === slide.correct;
      const dim = quiz && reveal && !isRight;
      const from = (reveal && o.from && WHO[o.from]) ? '<span class="from from-' + o.from + '">' + esc(WHO[o.from].tag[lang]) + '</span>' : '';
      const mine = myVote === o.id ? ' mine' : '';
      return '<div class="opt' + (isRight ? ' right' : '') + (dim ? ' dim' : '') + mine + '" data-opt="' + o.id + '">' +
        '<div class="opt-bar" style="width:' + t.pct(o.id) + '%"></div>' +
        '<span class="opt-letter">' + o.id.toUpperCase() + '</span>' +
        '<span class="opt-text">' + esc(o[lang]) + from + '</span>' +
        '<span class="opt-num"><b>' + t.pct(o.id) + '%</b><small>' + t.n(o.id) + '</small></span>' +
        '</div>';
    }).join('');
  }

  /* lugar de personagem no palco: o desenho 2D fica por baixo do 3D, como reserva */
  function fig(who, mood, anim, face) {
    return '<div class="c3d" data-who="' + who + '" data-anim="' + anim + '"' + (face ? ' data-face="' + face + '"' : '') + '>' + C[who](mood) + '</div>';
  }
  const ANIM = { happy: 'happy', worried: 'worried', doubt: 'doubt', joy: 'jump' };
  /* cabeçalho do balão: aceita texto ou lista de linhas; slide.joy pinta-o de verde */
  function bhead(slide, b) {
    const lines = Array.isArray(b) ? b : [b];
    return '<div class="bubble-head' + (slide.joy ? ' joy' : '') + '">' + lines.map(x => '<span class="bh-line">' + esc(x) + '</span>').join('') + '</div>';
  }

  /* fundo das páginas que abrem uma ronda: tom azul, riscas, rota Equador–Portugal e o número da ronda em grande */
  function roundBg(n) {
    return '<div class="round-bg" aria-hidden="true"><svg viewBox="0 0 1600 900" preserveAspectRatio="none">' +
      '<text x="1570" y="860" text-anchor="end" class="rb-num">' + esc(n) + '</text>' +
      '<path d="M120 800 C 420 760, 520 420, 860 420 S 1300 260, 1480 130" class="rb-route"/>' +
      '<circle cx="120" cy="800" r="14" class="rb-dot"/><circle cx="1480" cy="130" r="14" class="rb-dot"/>' +
      '<path d="M0 0 H1600 V18 H0Z" class="rb-band"/><path d="M0 882 H1600 V900 H0Z" class="rb-band"/>' +
      '</svg></div>';
  }

  /* ---------- PALCO ---------- */
  function stage(slide, st, counts, ctx) {
    const L = (ctx && ctx.lang) === 'pt' ? 'pt' : 'es', p = slide[L] || {}, U = UI[L];
    let h = '';
    switch (slide.type) {
      case 'title':
        h = '<div class="s-title">' +
          '<div class="card title-card"><div class="kicker">' + esc(p.kicker) + '</div><h1>' + esc(p.title) + '</h1><p>' + esc(p.text) + '</p></div>' +
          '<div class="title-right"><div class="figure tall">' + fig('mateo', 'happy', 'wave') + '</div>' +
          '<div class="qr-big card">' + ctx.qr + '<div class="qr-url">' + esc(ctx.joinShort) + '</div></div></div></div>';
        break;
      case 'say':
        h = '<div class="s-say"><div class="figure tall">' + (slide.who === 'mateo' || slide.who === 'ep' ? fig(slide.who, slide.mood, slide.anim || (slide.who === 'ep' ? 'talk' : (ANIM[slide.mood] || 'idle'))) : C[slide.who](slide.mood)) + '</div>' +
          '<div class="bubble big' + (slide.joy ? ' joyful' : '') + '">' + bhead(slide, p.bubble) + '<p>' + esc(p.text) + '</p></div></div>';
        break;
      case 'cast':
        h = '<div class="s-cast"><h2 class="hd">' + esc(p.title) + '</h2><div class="cast-row">' +
          ['agencia', 'ia', 'ep'].map(k => '<div class="cast-col c-' + k + '"><div class="bubble small b-' + k + '">' + esc(slide.lines[k][L]) + '</div>' +
            '<div class="figure mid">' + (k === 'ep' ? fig('ep', 'happy', 'wave') : WHO[k].draw()) + '</div><div class="nameplate n-' + k + '"><b>' + esc(WHO[k].name) + '</b><span>' + esc(WHO[k].role[L]) + '</span></div></div>').join('') +
          '</div></div>';
        break;
      case 'scene':
        h = '<div class="s-scene"><div class="scene-head"><span class="round round-new">' + U.round + ' ' + slide.round + ' · ' + U.newRound + '</span><h2>' + esc(p.title) + '</h2></div>' +
          '<p class="scene-text">' + esc(p.text) + '</p><div class="scene-row">' +
          '<div class="scene-mateo"><div class="figure mid">' + fig('mateo', slide.mood || 'doubt', slide.mood === 'worried' ? 'worried' : 'doubt', 'right') + '</div><div class="nameplate n-mateo"><b>Mateo</b><span>' + (L === 'es' ? 'Cuenca, Ecuador' : 'Cuenca, Equador') + '</span></div></div>' +
          ['agencia', 'ia'].map(k => '<div class="scene-col c-' + k + '"><div class="bubble small b-' + k + '">' + esc(slide.lines[k][L]) + '</div><div class="figure short">' + WHO[k].draw() + '</div><div class="nameplate n-' + k + '"><b>' + esc(WHO[k].name) + '</b><span>' + esc(WHO[k].role[L]) + '</span></div></div>').join('') +
          '</div></div>';
        break;
      case 'vote': {
        const t = tally(counts, slide.q, slide.options);
        const reveal = st.phase === 'reveal';
        const badge = reveal ? U.closed : U.open;
        let right;
        if (reveal && p.ines) {
          right = '<div class="vote-side"><div class="bubble small b-ep">' + esc(p.ines) + '</div><div class="figure mid">' + fig('ep', 'happy', 'point', 'left') + '</div><div class="nameplate n-ep"><b>Inês</b><span>Estudar Portugal · Lisboa</span></div></div>';
        } else if (reveal) {
          right = '<div class="vote-side"><div class="figure mid">' + fig('mateo', 'happy', 'happy', 'left') + '</div></div>';
        } else {
          right = '<div class="vote-side"><div class="qr-mid card">' + ctx.qr + '<div class="qr-url">' + esc(ctx.joinShort) + '</div></div><div class="figure short">' + fig('mateo', 'doubt', 'doubt', 'left') + '</div></div>';
        }
        h = '<div class="s-vote' + (reveal ? ' is-reveal' : ' is-open') + '"><div class="vote-main">' +
          '<div class="vote-head"><span class="badge' + (reveal ? '' : ' live') + '">' + badge + '</span>' +
          (slide.round ? '<span class="round">' + U.round + ' ' + slide.round + '</span>' : '') +
          (slide.reflect ? '<span class="round reflect">' + U.reflect + '</span>' : '') +
          '<span class="count"><b data-total>' + t.total + '</b> ' + (t.total === 1 ? U.vote1 : U.votes) + '</span></div>' +
          '<h2>' + esc(p.title) + '</h2><div class="opts">' + optionRows(slide, st, counts, L, 'stage') + '</div>' +
          (reveal ? '<div class="explain">' + esc(p.explain) + '</div>' : '') +
          '</div>' + right + '</div>';
        break;
      }
      case 'compare':
        h = '<div class="s-compare"><h2 class="hd">' + esc(p.title) + '</h2><div class="cmp-row">' + compareCols(slide, counts, L) + '</div></div>';
        break;
      case 'lesson':
        h = '<div class="s-lesson"><div class="figure mid">' + fig('mateo', 'happy', 'happy', 'right') + '</div><div class="lesson-box card"><h1>' + esc(p.title) + '</h1><p>' + esc(p.text) + '</p></div><div class="figure mid">' + fig('ep', 'happy', 'nod', 'left') + '</div></div>';
        break;
      case 'end':
        h = '<div class="s-end"><div class="card end-card"><img class="end-logo" src="/assets/logo-estudar-portugal.svg" alt="Estudar Portugal"><h1>' + esc(p.title) + '</h1><p>' + esc(p.text) + '</p><p class="link">' + esc(p.link) + '</p></div>' +
          '<div class="figure tall">' + fig('mateo', 'happy', 'celebrate') + '</div><div class="figure tall">' + fig('ep', 'happy', 'wave') + '</div></div>';
        break;
    }
    const cap = L === 'pt' ? caption(slide) : '';
    return (slide.type === 'scene' ? roundBg(slide.round) : '') + '<div class="stage-inner">' + h + '</div>' + (cap ? '<div class="subtitle"><span class="flag-es">ES</span>' + esc(cap) + '</div>' : '');
  }

  function compareCols(slide, counts, lang) {
    const base = TALK.slides.find(s => s.q === slide.compare[0]);
    const labels = [slide[lang].a, slide[lang].b];
    return slide.compare.map((q, i) => {
      const t = tally(counts, q, base.options);
      return '<div class="cmp-col"><h3>' + esc(labels[i]) + ' <small>' + t.total + ' ' + UI[lang].votes + '</small></h3>' +
        base.options.map(o => '<div class="opt"><div class="opt-bar" style="width:' + t.pct(o.id) + '%"></div><span class="opt-letter">' + o.id.toUpperCase() + '</span><span class="opt-text">' + esc(o[lang]) + '</span><span class="opt-num"><b>' + t.pct(o.id) + '%</b></span></div>').join('') +
        '</div>';
    }).join('');
  }

  /* ---------- TELEMÓVEL ---------- */
  function phone(slide, st, counts, lang, myVote) {
    const p = slide[lang] || {}, u = UI[lang];
    switch (slide.type) {
      case 'title':
        return '<div class="ph-card"><div class="kicker">' + esc(p.kicker) + '</div><h1>' + esc(p.title) + '</h1><p>' + esc(p.text) + '</p><div class="ph-fig">' + C.mateo('happy') + '</div><p class="hint">' + esc(u.waiting) + '</p></div>';
      case 'say':
        return '<div class="ph-say"><div class="ph-fig' + (slide.anim === 'jump' ? ' hop' : '') + '">' + C[slide.who](slide.mood) + '</div><div class="bubble' + (slide.joy ? ' joyful' : '') + '">' + bhead(slide, p.bubble) + '<p>' + esc(p.text) + '</p></div></div>';
      case 'cast':
        return '<h2 class="ph-h">' + esc(p.title) + '</h2>' + ['agencia', 'ia', 'ep'].map(k => personCard(k, slide.lines[k][lang], lang)).join('');
      case 'scene':
        return '<div class="ph-newround"><div class="ph-round round-new">' + u.round + ' ' + slide.round + ' · ' + u.newRound + '</div><h2 class="ph-h">' + esc(p.title) + '</h2><p class="ph-text">' + esc(p.text) + '</p></div>' +
          ['agencia', 'ia'].map(k => personCard(k, slide.lines[k][lang], lang)).join('');
      case 'vote': {
        const reveal = st.phase === 'reveal', open = st.phase === 'open';
        const t = tally(counts, slide.q, slide.options);
        let h = (slide.round ? '<div class="ph-round">' + u.round + ' ' + slide.round + '</div>' : '') +
          (slide.reflect ? '<div class="ph-round reflect">' + u.reflect + '</div>' : '') +
          '<h2 class="ph-h">' + esc(p.title) + '</h2>';
        if (open) {
          h += '<p class="hint">' + esc(myVote ? u.yourVote : u.tapVote) + '</p><div class="ph-opts">' +
            slide.options.map(o => '<button class="ph-opt' + (myVote === o.id ? ' mine' : '') + '" data-vote="' + o.id + '"><span class="opt-letter">' + o.id.toUpperCase() + '</span><span>' + esc(o[lang]) + '</span></button>').join('') + '</div>';
        } else {
          h += '<div class="opts ph-results">' + optionRows(slide, st, counts, lang, 'phone', myVote) + '</div>' +
            '<p class="ph-total">' + t.total + ' ' + u.votes + '</p>';
          if (reveal) {
            if (slide.kind === 'quiz') {
              const ok = myVote && myVote === slide.correct;
              h += (myVote ? '<p class="ph-verdict ' + (ok ? 'ok' : 'ko') + '">' + (ok ? '✔ ' : '✘ ') + esc(u.youChose) + ' ' + myVote.toUpperCase() + '</p>' : '') +
                personCard('ep', p.ines, lang) + '<div class="ph-explain">' + esc(p.explain) + '</div>';
            } else h += (p.ines ? personCard('ep', p.ines, lang) : '') + '<div class="ph-explain">' + esc(p.explain) + '</div>';
          } else h += '<p class="hint">' + esc(u.resultsSoon) + '</p>';
        }
        return h;
      }
      case 'compare':
        return '<h2 class="ph-h">' + esc(p.title) + '</h2><div class="ph-cmp">' + compareCols(slide, counts, lang) + '</div>';
      case 'lesson':
        return '<div class="ph-card lesson"><h1>' + esc(p.title) + '</h1><p>' + esc(p.text) + '</p></div>';
      case 'end':
        return '<div class="ph-card"><img class="end-logo" src="/assets/logo-estudar-portugal.svg" alt="Estudar Portugal"><h1>' + esc(p.title) + '</h1><p>' + esc(p.text) + '</p><p><a href="https://estudarportugal.com" target="_blank" rel="noopener">' + esc(p.link) + '</a></p><div class="ph-fig">' + C.ep('happy') + '</div></div>';
    }
    return '';
  }

  function personCard(k, line, lang) {
    return '<div class="ph-person c-' + k + '"><div class="ph-mini">' + WHO[k].draw() + '</div><div><div class="ph-name"><b>' + esc(WHO[k].name) + '</b> · ' + esc(WHO[k].role[lang]) + '</div><div class="bubble small b-' + k + '">' + esc(line) + '</div></div></div>';
  }

  root.RENDER = { stage, phone, tally, esc, UI, WHO };
})(window);
