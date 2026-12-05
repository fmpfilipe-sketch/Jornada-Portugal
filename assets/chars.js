/* Personagens em SVG, desenhadas para esta apresentação. */
(function (root) {
  const INK = '#1f1a14';
  const S = 'stroke="' + INK + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';

  function mouth(mood, cx, cy) {
    if (mood === 'joy') return '<path d="M' + (cx - 20) + ' ' + (cy - 4) + ' Q' + cx + ' ' + (cy - 1) + ' ' + (cx + 20) + ' ' + (cy - 4) + ' Q' + (cx + 18) + ' ' + (cy + 24) + ' ' + cx + ' ' + (cy + 24) + ' Q' + (cx - 18) + ' ' + (cy + 24) + ' ' + (cx - 20) + ' ' + (cy - 4) + ' Z" fill="#7a2430" ' + S + '/>' +
      '<path d="M' + (cx - 16) + ' ' + (cy - 2) + ' Q' + cx + ' ' + (cy + 1) + ' ' + (cx + 16) + ' ' + (cy - 2) + ' L' + (cx + 15) + ' ' + (cy + 4) + ' Q' + cx + ' ' + (cy + 7) + ' ' + (cx - 15) + ' ' + (cy + 4) + ' Z" fill="#fff"/>' +
      '<ellipse cx="' + cx + '" cy="' + (cy + 17) + '" rx="8" ry="4" fill="#df6b78"/>';
    if (mood === 'happy') return '<path d="M' + (cx - 14) + ' ' + cy + ' Q' + cx + ' ' + (cy + 16) + ' ' + (cx + 14) + ' ' + cy + '" fill="#fff" ' + S + '/>';
    if (mood === 'worried') return '<path d="M' + (cx - 11) + ' ' + (cy + 6) + ' Q' + cx + ' ' + (cy - 5) + ' ' + (cx + 11) + ' ' + (cy + 6) + '" fill="none" ' + S + '/>';
    if (mood === 'doubt') return '<path d="M' + (cx - 10) + ' ' + (cy + 3) + ' L' + (cx + 10) + ' ' + (cy - 1) + '" fill="none" ' + S + '/>';
    return '<path d="M' + (cx - 10) + ' ' + (cy + 1) + ' Q' + cx + ' ' + (cy + 7) + ' ' + (cx + 10) + ' ' + (cy + 1) + '" fill="none" ' + S + '/>';
  }
  function brows(mood) {
    if (mood === 'joy') return '<path d="M74 82 Q82 74 90 82 M110 82 Q118 74 126 82" ' + S + ' fill="none"/>';
    if (mood === 'worried') return '<path d="M74 86 L90 92 M126 86 L110 92" ' + S + ' fill="none"/>';
    if (mood === 'doubt') return '<path d="M74 88 L90 88 M110 82 L126 88" ' + S + ' fill="none"/>';
    return '<path d="M74 88 Q82 82 90 88 M110 88 Q118 82 126 88" ' + S + ' fill="none"/>';
  }

  function arm(d, hx, hy) {
    return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="22" stroke-linecap="round"/>' +
      '<path d="' + d + '" fill="none" stroke="#f2c230" stroke-width="15" stroke-linecap="round"/>' +
      '<circle cx="' + hx + '" cy="' + hy + '" r="11" fill="#c98b5e" ' + S + '/>';
  }

  // Mateo: estudante equatoriano, camisola amarela, mochila azul, pin com as cores do Equador
  function mateo(mood) {
    mood = mood || 'neutral';
    return '<svg class="char" viewBox="0 0 200 430" xmlns="http://www.w3.org/2000/svg" aria-label="Mateo">' +
      '<ellipse cx="100" cy="418" rx="70" ry="9" fill="rgba(0,0,0,.18)"/>' +
      // pernas
      '<rect x="68" y="280" width="28" height="122" rx="8" fill="#2f4f7f" ' + S + '/>' +
      '<rect x="104" y="280" width="28" height="122" rx="8" fill="#2f4f7f" ' + S + '/>' +
      '<path d="M58 404 h40 v12 h-46 z" fill="#f4f1ea" ' + S + '/><path d="M102 404 h40 l6 12 h-46 z" fill="#f4f1ea" ' + S + '/>' +
      // mochila (alças)
      '<rect x="40" y="168" width="26" height="86" rx="10" fill="#1d4e89" ' + S + '/>' +
      // tronco
      '<path d="M58 176 Q58 156 82 152 L118 152 Q142 156 142 176 L146 292 L54 292 Z" fill="#f2c230" ' + S + '/>' +
      '<path d="M84 152 Q100 172 116 152" fill="none" ' + S + '/>' +
      '<path d="M70 168 L76 290" ' + S + ' fill="none"/>' +
      // pin Equador
      '<g transform="translate(118 196)"><rect x="-9" y="-9" width="18" height="18" rx="9" fill="#ffd100" ' + S.replace('4"', '2.5"') + '/><rect x="-8" y="0" width="16" height="4" fill="#0033a0"/><rect x="-7" y="4" width="14" height="3" fill="#d52b1e"/></g>' +
      // braços
      (mood === 'joy' ? arm('M140 172 Q176 120 170 40', 170, 32) + arm('M60 172 Q24 120 30 40', 30, 32) :
        arm('M142 176 Q160 220 156 270', 156, 276) + arm('M58 176 Q40 222 46 270', 46, 276)) +
      // pescoço e cabeça
      '<rect x="88" y="132" width="24" height="24" fill="#c98b5e" ' + S + '/>' +
      '<circle cx="100" cy="100" r="46" fill="#c98b5e" ' + S + '/>' +
      '<circle cx="54" cy="104" r="9" fill="#c98b5e" ' + S + '/><circle cx="146" cy="104" r="9" fill="#c98b5e" ' + S + '/>' +
      '<path d="M54 92 Q52 48 100 46 Q150 46 148 92 Q140 70 120 72 Q122 62 108 64 Q96 74 70 72 Q58 76 54 92 Z" fill="#2a1d14" ' + S + '/>' +
      brows(mood) +
      (mood === 'joy' ? '<path d="M75 104 Q82 94 89 104 M111 104 Q118 94 125 104" ' + S + ' fill="none"/>' +
        '<ellipse cx="70" cy="118" rx="8" ry="5" fill="#ee8f86" opacity=".55"/><ellipse cx="130" cy="118" rx="8" ry="5" fill="#ee8f86" opacity=".55"/>' :
        '<circle cx="82" cy="102" r="5" fill="' + INK + '"/><circle cx="118" cy="102" r="5" fill="' + INK + '"/>') +
      '<path d="M100 108 Q96 118 102 120" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
      mouth(mood, 100, 128) +
      (mood === 'worried' ? '<path d="M150 70 q6 10 0 14 q-6 -4 0 -14z" fill="#7cc4ff" stroke="' + INK + '" stroke-width="2"/>' : '') +
      '</svg>';
  }

  // Don Garantizado: vendedor da agência, fato vistoso, óculos escuros, megafone
  function agencia() {
    return '<svg class="char" viewBox="0 0 220 430" xmlns="http://www.w3.org/2000/svg" aria-label="Agência">' +
      '<ellipse cx="105" cy="418" rx="74" ry="9" fill="rgba(0,0,0,.18)"/>' +
      '<rect x="72" y="280" width="28" height="122" rx="6" fill="#6b2142" ' + S + '/><rect x="108" y="280" width="28" height="122" rx="6" fill="#6b2142" ' + S + '/>' +
      '<path d="M60 404 h42 v12 h-48 z" fill="#d9a520" ' + S + '/><path d="M106 404 h42 l6 12 h-48 z" fill="#d9a520" ' + S + '/>' +
      '<path d="M60 174 Q62 154 86 150 L124 150 Q148 154 150 174 L154 292 L56 292 Z" fill="#8c2a55" ' + S + '/>' +
      '<path d="M90 150 L105 196 L120 150 Z" fill="#fff" ' + S + '/>' +
      '<path d="M101 160 L109 160 L112 196 L105 206 L98 196 Z" fill="#e8c21a" ' + S.replace('4"', '3"') + '/>' +
      '<path d="M86 150 L100 214 M124 150 L110 214" ' + S + ' fill="none"/>' +
      // braço com megafone
      '<path d="M150 176 Q178 170 186 140" fill="none" stroke="' + INK + '" stroke-width="22" stroke-linecap="round"/>' +
      '<path d="M150 176 Q178 170 186 140" fill="none" stroke="#8c2a55" stroke-width="15" stroke-linecap="round"/>' +
      '<g transform="translate(186 120) rotate(-30)"><path d="M-8 -8 L30 -26 L30 26 L-8 8 Z" fill="#e23b2e" ' + S + '/><rect x="-18" y="-9" width="12" height="18" rx="3" fill="#f4f1ea" ' + S + '/></g>' +
      '<path d="M200 70 l14 -10 M206 96 l16 0 M198 122 l14 10" ' + S + ' fill="none"/>' +
      '<path d="M60 176 Q40 222 48 270" fill="none" stroke="' + INK + '" stroke-width="22" stroke-linecap="round"/>' +
      '<path d="M60 176 Q40 222 48 270" fill="none" stroke="#8c2a55" stroke-width="15" stroke-linecap="round"/>' +
      '<circle cx="48" cy="276" r="11" fill="#e0a77a" ' + S + '/>' +
      '<rect x="92" y="130" width="26" height="24" fill="#e0a77a" ' + S + '/>' +
      '<ellipse cx="105" cy="96" rx="46" ry="48" fill="#e0a77a" ' + S + '/>' +
      '<path d="M58 86 Q60 44 106 42 Q152 44 152 84 Q130 58 104 62 Q80 60 58 86 Z" fill="#111" ' + S + '/>' +
      '<path d="M66 92 h34 l-4 16 h-26 z M110 92 h34 l-4 16 h-26 z M100 96 h10" fill="#111" ' + S + '/>' +
      '<path d="M84 120 Q105 112 126 120 Q118 126 105 122 Q92 126 84 120 Z" fill="#2a1d14" ' + S.replace('4"', '2"') + '/>' +
      '<path d="M88 130 Q105 144 122 130" fill="#fff" ' + S + '/>' +
      '<path d="M96 132 v6 M105 133 v7 M114 132 v6" stroke="' + INK + '" stroke-width="2"/>' +
      '</svg>';
  }

  // ChatBot: um ecrã com cara, sem corpo e sem morada
  function ia() {
    return '<svg class="char" viewBox="0 0 220 430" xmlns="http://www.w3.org/2000/svg" aria-label="Inteligência artificial">' +
      '<ellipse cx="110" cy="418" rx="60" ry="8" fill="rgba(0,0,0,.18)"/>' +
      '<path d="M110 300 L110 404" ' + S + '/><path d="M70 410 h80" ' + S + ' stroke-width="8"/>' +
      '<path d="M110 92 L110 64" ' + S + '/><circle cx="110" cy="56" r="10" fill="#5cc8ff" ' + S + '><animate attributeName="fill" values="#5cc8ff;#d6f3ff;#5cc8ff" dur="1.6s" repeatCount="indefinite"/></circle>' +
      '<rect x="24" y="92" width="172" height="208" rx="26" fill="#cfd8dc" ' + S + '/>' +
      '<rect x="42" y="112" width="136" height="120" rx="14" fill="#1b2a33" ' + S + '/>' +
      '<rect x="68" y="146" width="22" height="30" rx="6" fill="#5cc8ff"><animate attributeName="height" values="30;3;30;30" keyTimes="0;.05;.1;1" dur="3.5s" repeatCount="indefinite"/></rect>' +
      '<rect x="130" y="146" width="22" height="30" rx="6" fill="#5cc8ff"><animate attributeName="height" values="30;3;30;30" keyTimes="0;.05;.1;1" dur="3.5s" repeatCount="indefinite"/></rect>' +
      '<path d="M84 200 Q110 216 136 200" fill="none" stroke="#5cc8ff" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="50" y="248" width="120" height="12" rx="6" fill="#90a4ae" ' + S.replace('4"', '2"') + '/>' +
      '<rect x="50" y="268" width="80" height="12" rx="6" fill="#90a4ae" ' + S.replace('4"', '2"') + '/>' +
      '<path d="M24 196 Q2 214 12 246 M196 196 Q218 214 208 246" fill="none" ' + S + '/>' +
      '</svg>';
  }

  // Inês: da equipa da Estudar Portugal, em Lisboa; casaco verde e pasta com documentos
  function ep(mood) {
    mood = mood || 'happy';
    return '<svg class="char" viewBox="0 0 200 430" xmlns="http://www.w3.org/2000/svg" aria-label="Inês, Estudar Portugal">' +
      '<ellipse cx="100" cy="418" rx="66" ry="9" fill="rgba(0,0,0,.18)"/>' +
      '<rect x="72" y="282" width="24" height="120" rx="8" fill="#26303a" ' + S + '/><rect x="104" y="282" width="24" height="120" rx="8" fill="#26303a" ' + S + '/>' +
      '<path d="M62 404 h36 v12 h-42 z" fill="#7a2e1d" ' + S + '/><path d="M104 404 h36 l6 12 h-42 z" fill="#7a2e1d" ' + S + '/>' +
      // cabelo atrás
      '<path d="M50 100 Q44 170 64 196 L136 196 Q156 170 150 100 Z" fill="#3b2418" ' + S + '/>' +
      '<path d="M60 176 Q62 156 84 152 L116 152 Q138 156 140 176 L146 294 L54 294 Z" fill="#1f7a4c" ' + S + '/>' +
      '<path d="M86 152 L100 184 L114 152 Z" fill="#f4f1ea" ' + S + '/>' +
      '<path d="M84 152 L96 230 M116 152 L104 230" ' + S + ' fill="none"/>' +
      // pasta
      '<g transform="translate(112 218) rotate(-8)"><rect x="0" y="0" width="56" height="70" rx="5" fill="#d52b1e" ' + S + '/><rect x="8" y="10" width="40" height="8" rx="3" fill="#ffd100"/><text x="28" y="50" text-anchor="middle" font-family="Bowlby One, Impact, sans-serif" font-size="20" fill="#fff">PT</text></g>' +
      '<path d="M140 176 Q156 214 142 248" fill="none" stroke="' + INK + '" stroke-width="22" stroke-linecap="round"/>' +
      '<path d="M140 176 Q156 214 142 248" fill="none" stroke="#1f7a4c" stroke-width="15" stroke-linecap="round"/>' +
      '<path d="M60 176 Q36 150 44 116" fill="none" stroke="' + INK + '" stroke-width="22" stroke-linecap="round"/>' +
      '<path d="M60 176 Q36 150 44 116" fill="none" stroke="#1f7a4c" stroke-width="15" stroke-linecap="round"/>' +
      '<circle cx="44" cy="108" r="11" fill="#e8b48f" ' + S + '/>' +
      '<rect x="90" y="132" width="20" height="24" fill="#e8b48f" ' + S + '/>' +
      '<ellipse cx="100" cy="100" rx="42" ry="46" fill="#e8b48f" ' + S + '/>' +
      '<path d="M56 98 Q54 48 100 48 Q148 48 144 98 Q132 66 100 70 Q78 70 70 84 Q64 90 56 98 Z" fill="#3b2418" ' + S + '/>' +
      '<circle cx="100" cy="44" r="14" fill="#3b2418" ' + S + '/>' +
      brows(mood) +
      '<circle cx="84" cy="102" r="5" fill="' + INK + '"/><circle cx="116" cy="102" r="5" fill="' + INK + '"/>' +
      '<circle cx="74" cy="116" r="6" fill="#f08f7e" opacity=".55"/><circle cx="126" cy="116" r="6" fill="#f08f7e" opacity=".55"/>' +
      mouth(mood, 100, 124) +
      '</svg>';
  }

  root.CHARS = { mateo, agencia, ia, ep };
})(window);
