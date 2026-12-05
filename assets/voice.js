/* Vozes da apresentação, com a síntese de voz do próprio browser (Web Speech API).
   Três papéis, sempre em espanhol:
     narrador  · homem, ~25 anos: narração e falas do Mateo, da agência e do ChatBot
     pregunta  · homem, ~40 anos: perguntas, opções e resposta certa
     ines      · mulher, ~27 anos: tudo o que a Inês diz e os textos das caixas verdes
                 (resposta certa e explicação), com voz alegre e viva
   O browser não indica a idade nem o género das vozes: escolhe-se pelo nome conhecido
   da voz e afina-se a idade com o tom (pitch) e a velocidade. No palco, o painel
   «Voces» deixa escolher a voz de cada papel; a escolha fica guardada nesse computador. */
(function (root) {
  const S = root.speechSynthesis;
  const NAMES = { agencia: 'Don Garantizado', ia: 'ChatBot' };

  const ROLES = {
    narrador: { label: 'Narrador (25 años)', gender: 'm', pitch: 1.06, rate: 1.03 },
    pregunta: { label: 'Preguntas (40 años)', gender: 'm', pitch: 0.82, rate: 0.93 },
    ines: { label: 'Inês (27 años)', gender: 'f', pitch: 1.22, rate: 0.98, lively: true }
  };

  const MALE = /eddy|reed|rocko|grandpa|jorge|ra[uú]l|pablo|[aá]lvaro|tom[aá]s|gonzalo|alonso|gerardo|juan|diego|carlos|enrique|andr[eé]s|jos[eé]|mart[ií]n|federico|emilio|lorenzo|rodrigo|\bmale\b|hombre|masculin/i;
  const FEMALE = /\bflo\b|sandy|shelley|grandma|dalia|sabina|helena|laura|elvira|elena|salom[eé]|paloma|paulina|m[oó]nica|marisol|sof[ií]a|luc[ií]a|camila|valentina|isabela|ximena|renata|catalina|\bfemale\b|mujer|femenin|google espa/i;
  const LATAM = /^es[-_](419|MX|US|AR|CO|CL|PE|VE|EC|UY|PY|BO|CR|DO|GT|HN|NI|PA|PR|SV|CU)/i;

  const ls = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  };

  let enabled = false, lastKey = '', voices = [];

  function loadVoices() {
    if (!S) return [];
    voices = S.getVoices().filter(v => /^es/i.test(v.lang));
    return voices;
  }
  if (S) {
    loadVoices();
    if ('onvoiceschanged' in S) S.addEventListener('voiceschanged', loadVoices);
  }

  function genderOf(v) {
    if (FEMALE.test(v.name)) return 'f';
    if (MALE.test(v.name)) return 'm';
    return '?';
  }
  function score(v, role) {
    const g = genderOf(v);
    let s = 0;
    if (g === ROLES[role].gender) s += 10;
    else if (g === '?') s += 3;
    if (LATAM.test(v.lang)) s += 4;
    if (/natural|online|neural|premium|enhanced|mejorad/i.test(v.name)) s += 2;
    if (/grandpa|grandma|abuel/i.test(v.name)) s -= 8; // vozes idosas
    // preferências por papel entre as vozes do macOS
    if (role === 'narrador' && /eddy/i.test(v.name)) s += 2;
    if (role === 'pregunta' && /reed|rocko/i.test(v.name)) s += 2;
    if (role === 'ines' && /paulina|shelley/i.test(v.name)) s += 1;
    return s;
  }
  /* voz escolhida para cada papel: a guardada no painel ou a melhor disponível,
     evitando repetir a mesma voz nos dois papéis masculinos quando há alternativa */
  function assign() {
    loadVoices();
    const out = {};
    const used = new Set();
    for (const role of ['ines', 'narrador', 'pregunta']) {
      const saved = ls.get('mateo.voice.' + role);
      let v = saved && voices.find(x => x.voiceURI === saved);
      if (!v && voices.length) {
        const ranked = voices.slice().sort((a, b) => score(b, role) - score(a, role));
        v = ranked.find(x => !used.has(x.voiceURI)) || ranked[0];
      }
      out[role] = v || null;
      if (v) used.add(v.voiceURI);
    }
    return out;
  }

  function clean(t) {
    return String(t || '').replace(/[«»"“”]/g, '').replace(/\s·\s/g, ', ').replace(/\s+/g, ' ').trim();
  }
  /* falas até ~160 caracteres: o Chrome corta falas longas ao fim de ~15 s;
     frases curtas juntam-se à seguinte para não haver pausas artificiais */
  function chunks(t, lively) {
    const parts = clean(t).split(lively ? /(?<=[.!?…,;:])\s+/ : /(?<=[.!?…])\s+/).filter(Boolean);
    const pieces = [];
    for (const p of parts) {
      if (p.length <= 160) { pieces.push(p); continue; }
      let cur = '';
      for (const w of p.split(/(?<=[,;:])\s+/)) {
        if (cur && (cur + ' ' + w).length > 160) { pieces.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
      }
      if (cur) pieces.push(cur);
    }
    const out = [];
    const max = lively ? 70 : 160;
    for (const p of pieces) {
      if (out.length && (out[out.length - 1] + ' ' + p).length <= max && (!lively || out[out.length - 1].length < 25)) out[out.length - 1] += ' ' + p;
      else out.push(p);
    }
    return out;
  }

  /* o que se lê em cada diapositivo, por ordem */
  function script(slide, phase) {
    const e = slide.es || {}, L = [];
    const say = (role, text) => {
      if (Array.isArray(text)) text = text.join(' ');
      if (text) text = text.replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, '').replace(/\s+/g, ' ').trim();
      if (text) L.push({ role, text });
    };
    const line = (k) => {
      const t = slide.lines && slide.lines[k] && slide.lines[k].es;
      if (!t) return;
      if (k === 'ep') say('ines', t); else say('narrador', NAMES[k] + ': ' + t);
    };
    switch (slide.type) {
      case 'title': say('narrador', e.title); say('narrador', e.text); break;
      case 'say': { const r = slide.who === 'ep' ? 'ines' : 'narrador'; say(r, e.bubble); say(r, e.text); break; }
      case 'cast': say('narrador', e.title); say('narrador', e.text); ['agencia', 'ia', 'ep'].forEach(line); break;
      case 'scene': say('narrador', e.title); say('narrador', e.text); ['agencia', 'ia'].forEach(line); break;
      case 'vote':
        if (phase === 'reveal') {
          // caixas verdes (resposta certa e explicação): lidas pela Inês
          if (slide.kind === 'quiz' && slide.correct) {
            const o = slide.options.find(x => x.id === slide.correct);
            if (o) say('ines', '¡Respuesta correcta, la ' + o.id.toUpperCase() + '! ' + o.es + '.');
          }
          say('ines', e.ines);
          say('ines', e.explain);
        } else {
          say('pregunta', e.title);
          slide.options.forEach(o => say('pregunta', o.id.toUpperCase() + ', ' + o.es + '.'));
        }
        break;
      case 'compare': say('narrador', e.title); break;
      case 'lesson': say('narrador', e.title); say('narrador', e.text); break;
      case 'end': say('narrador', e.title); say('narrador', e.text); break;
    }
    return L;
  }

  function utter(role, text, voice, i) {
    const u = new SpeechSynthesisUtterance(text);
    const r = ROLES[role];
    if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'es-MX';
    // voz viva: o tom sobe e desce de frase para frase e as exclamações sobem mais
    const lift = r.lively ? ((i % 2 ? -0.06 : 0.06) + (/[!¡]/.test(text) ? 0.08 : 0) + (/[?¿]/.test(text) ? 0.05 : 0)) : 0;
    u.pitch = Math.min(2, r.pitch + lift); u.rate = r.rate; u.volume = 1;
    u.onstart = () => { VOICE.speaking = role; };
    u.onend = () => { if (VOICE.speaking === role) VOICE.speaking = ''; };
    return u;
  }

  function speakList(list) {
    if (!S) return;
    S.cancel();
    const V = assign();
    let i = 0;
    for (const it of list) for (const c of chunks(it.text, ROLES[it.role].lively)) S.speak(utter(it.role, c, V[it.role], i++));
  }

  const VOICE = {
    available: !!S,
    speaking: '',
    ROLES,
    get enabled() { return enabled; },
    setEnabled(b) { enabled = !!b; if (!enabled) this.stop(); },
    /* chamado sempre que muda o diapositivo ou a fase; key evita repetir */
    play(slide, phase, key, force) {
      if (!enabled || !S || !slide) return;
      if (!force && key === lastKey) return;
      lastKey = key;
      speakList(script(slide, phase));
    },
    stop() { lastKey = ''; if (S) S.cancel(); this.speaking = ''; },
    script,
    voices() { return loadVoices(); },
    assigned() { return assign(); },
    genderOf,
    setVoice(role, uri) { ls.set('mateo.voice.' + role, uri || ''); },
    test(role) {
      if (!S) return;
      const sample = { narrador: 'Hola, soy el narrador de esta historia.', pregunta: '¿En quién confiarías más para preparar este cambio?', ines: '¡Hola! Soy Inês, de Estudar Portugal en Lisboa. ¡Vamos a hacerlo bien, paso a paso!' }[role];
      S.cancel();
      S.speak(utter(role, sample, assign()[role], 0));
    }
  };
  root.VOICE = VOICE;
})(typeof window !== 'undefined' ? window : globalThis);
