/* Forte — Lisboa.
   The launch greeting: a poster of one real view, Alfama from the Miradouro
   das Portas do Sol, looking east. Left to right, as they stand: São Vicente
   de Fora with its two towers and the long monastery, the Panteão's dome, the
   roofs stepping down to the Tagus, Santo Estêvão with its one bell tower.
   The 28 passes along the terrace, as it does. Heights are stretched a little;
   nothing is moved in from another part of town.

   A line draws the skyline and is gone once the colour is in. Then the whole
   poster shrinks into the Up next card and its inks turn to rosé: the same
   shapes, flat, with the near roofs running down to the ground the sprig
   stands on. No outlines on the card.

   Units: x runs 0–390 across a phone. The river's horizon is 0; the skyline is
   given in heights above it, everything nearer in y, downwards. */

const LISBOA = (() => {
  const n = (v) => +v.toFixed(1);
  const END = 392;
  const up = (list) => list.map(([c, ...a]) => c + a.map((v, i) => n(i % 2 ? -v : v)).join(' ')).join('');

  // One bell tower under its cupola: x0–x1, shoulders at h.
  const torre = (x0, x1, h, k = 1) => { const m = (x0 + x1) / 2; return [['L', x0, h], ['C', x0, h + 9 * k, m - 1.6, h + 10 * k, m - 1, h + 14 * k], ['L', m, h + 21 * k], ['L', m + 1, h + 14 * k], ['C', m + 1.6, h + 10 * k, x1, h + 9 * k, x1, h]]; };

  const VICENTE = up([['L', 7, 74], ...torre(7, 20, 98), ['L', 20, 87], ['L', 33, 87], ...torre(33, 46, 98), ['L', 46, 84]]);
  const MOSTEIRO = up([['L', 124, 73], ['L', 124, 52]]);
  const COLINA = up([['C', 126, 65, 151, 67, 155, 48]]);
  const PANTEAO = up([['L', 155, 53], ['C', 155, 66, 162, 73, 169.5, 75], ['L', 169.5, 82], ['Q', 172, 86, 172, 94], ['Q', 172, 86, 174.5, 82], ['L', 174.5, 75], ['C', 182, 73, 189, 66, 189, 53], ['L', 189, 42]]);
  const AMARELO = up([['L', 200, 42], ['L', 200, 30], ['L', 207, 40], ['L', 243, 40], ['L', 250, 30], ['L', 250, 19], ['L', 257, 27], ['L', 266, 27], ['L', 273, 19], ['L', 273, 8], ['L', 280.5, 15], ['L', 288, 8], ['L', 288, 0]]);
  const ESTEVAO = up([['L', 306, 0], ['L', 306, 8], ['L', 328, 26], ['L', 350, 8], ...torre(350, 364, 34, 0.85), ['L', 364, 0]]);
  const CITY = VICENTE + MOSTEIRO + COLINA + PANTEAO + AMARELO + ESTEVAO + `L${END} 0`;
  const START = 'M0-62';

  const box = (c, x, y, w, h) => `<path class="${c}" d="M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z"/>`;
  /* On the card: three flat tones of her rose. The sun, the landmarks, and
     the near roofs in one piece with the ground, which runs to the card's
     foot behind Start. SOLO is how far that is below the horizon. */
  const SOLO = 158, VB = [0, -122, END, 122 + SOLO];
  const TELHADOS = 'V-38L18-52L36-38V-30H44V-36L50-43H84L90-36V-26H98L114-38L130-26V-21H146V-27L152-34H184L190-27V-15H198L211-25L224-15V-10H232V-14L237-19H260L265-14V-4C278-2 288 3 306 4';
  const mark = () => `<svg class="lx-mark" viewBox="${VB.join(' ')}" aria-hidden="true">
    <circle class="tom-sol" cx="294" cy="-26" r="56"/><path class="tom-longe" d="${START}${VICENTE}${MOSTEIRO}H155${PANTEAO}${AMARELO}V12H0Z"/><path class="tom-longe" d="M306 12V0${ESTEVAO}V12Z"/>
    <path class="tom-vao" d="M10.500-87V-95a3 3 0 0 1 6 0V-87ZM36.500-87V-95a3 3 0 0 1 6 0V-87ZM354.200-22V-29a2.800 2.800 0 0 1 5.600 0V-22ZM325-13a3 3 0 1 0 6 0a3 3 0 1 0-6 0Z"/>
    <path class="tom-perto" d="M0 ${SOLO}${TELHADOS}H${END + 2}V${SOLO}Z"/>
    <path class="tom-luz" d="${[[12.5, -37], [19.5, -37], [60, -32], [70, -32], [112, -24], [162, -23], [171, -23], [209, -13]].map(([x, y]) => `M${x} ${y}h4v6.200h-4Z`).join('')}"/></svg>`;

  // Which windows are lit is fixed, so the poster is the same every day.
  let seed = 7; const lit = () => { seed = (seed * 73 + 41) % 1009; return seed % 100 < 36; };
  const janelas = (x, y, w, rows, cols, ww, wh, gap, arch) => { let s = '';
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const X = x + (w * (c + 0.5)) / cols - ww / 2, Y = y + r * gap, k = lit() ? 'wn lt' : 'wn';
      s += arch ? `<path class="${k}" d="M${n(X)} ${n(Y + wh)}V${n(Y + ww / 2)}a${n(ww / 2)} ${n(ww / 2)} 0 0 1 ${n(ww)} 0V${n(Y + wh)}Z"/>` : box(k, X, Y, ww, wh); }
    return s; };

  /* A house. t: 'end' shows its gable and one long side under the roof; 'hip'
     faces us under a hipped roof. s: scale of its windows. */
  const casa = ({ x, y, w, c, t = 'hip', g = 0.4, rh = 12, r = 'rf', rows = 2, cols = 3, s = 1, base = 60, arch, varanda, roupa, agua = 0, topo }) => {
    const ww = 3.6 * s, wh = 6.6 * s, gap = 12.5 * s, y0 = y + 6 * s; let o = '';
    if (t === 'end') { const G = w * g;
      o += `<path class="${c}" d="M${n(x)} ${base}V${y}L${n(x + G / 2)} ${n(y - rh)}L${n(x + G)} ${y}V${base}Z"/>` + box(c, x + G, y, w - G, base - y) + box('sh', x + G, y, w - G, base - y)
        + `<path class="${r}" d="M${n(x + G / 2 - 1.5)} ${n(y - rh - 1.5)}H${n(x + w - G * 0.12)}L${n(x + w + 1.5)} ${n(y + 1.5)}H${n(x + G)}Z"/>`
        + janelas(x, y0, G, rows, Math.max(1, Math.round(cols * g)), ww, wh, gap) + janelas(x + G, y0, w - G, rows, Math.max(1, Math.round(cols * (1 - g) + 0.4)), ww, wh, gap);
      for (let i = 0; i < agua; i++) { const X = x + G + ((w - G) * (i + 0.5)) / agua - 3.2 * s; o += box(c, X, y - rh * 0.62, 6.4 * s, rh * 0.62) + box('wn', X + 1.7 * s, y - rh * 0.5, 3 * s, rh * 0.42) + `<path class="rd" d="M${n(X - 1)} ${n(y - rh * 0.58)}l${n(4.2 * s)} ${n(-rh * 0.32)}l${n(4.2 * s)} ${n(rh * 0.32)}Z"/>`; }
    } else {
      o += box(c, x, y, w, base - y);
      o += topo ? box('fr', x - 1, y - 2.5, w + 2, 3) + `<path class="${r}" d="M${n(x + 5)} ${n(y - 2.5)}L${n(x + 10)} ${n(y - rh)}H${n(x + w - 10)}L${n(x + w - 5)} ${n(y - 2.5)}Z"/>` : `<path class="${r}" d="M${n(x - 2)} ${n(y + 1)}L${n(x + rh * 0.8)} ${n(y - rh)}H${n(x + w - rh * 0.8)}L${n(x + w + 2)} ${n(y + 1)}Z"/>`;
      o += janelas(x, y0, w, rows, cols, ww, wh, gap, arch);
    }
    if (varanda != null) { const Y = y0 + varanda * gap + wh; o += box('ir', x + 2, Y - 0.4, w - 4, 1.3); for (let X = x + 3; X < x + w - 2; X += 2.6 * s) o += box('ir', X, Y - 3 * s, 0.6, 3 * s); }
    if (roupa) { const [a, b, Y] = roupa; o += box('ir', a, Y, b - a, 0.7); ['cl1', 'cl2', 'cl1', 'cl3', 'cl1'].forEach((k, i) => { const q = (b - a) / 5; o += box(k, a + i * q + 0.8, Y, q - 1.6, [9, 7, 10, 8, 6][i]); }); }
    return o;
  };

  // The hill, back to front. These are the houses you see from the railing:
  // the long cream one with its balcony and washing, the pink one, the blue one.
  const TIER1 = { top: -66, base: 96, casas: [
    { x: -30, y: -40, w: 34, c: 'w1', rows: 3, cols: 3 }, { x: 60, y: -46, w: 70, c: 'w1', r: 'rd', rows: 1, cols: 7, s: 0.8, rh: 8 },
    { x: 122, y: -34, w: 34, c: 'w4', rows: 2, cols: 3, s: 0.8, rh: 8 }, { x: 150, y: -36, w: 26, c: 'w1', t: 'end', s: 0.8, rh: 9 }, { x: 176, y: -30, w: 26, c: 'w3', s: 0.8, rh: 8 },
    { x: 206, y: -18, w: 50, c: 'w5', r: 'rd', rows: 2, cols: 6, s: 0.8, rh: 0, arch: 1 },
    { x: -8, y: -28, w: 86, c: 'w2', rows: 5, cols: 6, rh: 9, varanda: 1, s: 1.05 },
    { x: 78, y: -14, w: 44, c: 'w3', topo: 1, rh: 7, rows: 3, cols: 4, arch: 1 }, { x: 120, y: -8, w: 50, c: 'w1', topo: 1, rh: 13, rows: 2, cols: 4, varanda: 0 },
    { x: 250, y: -4, w: 26, c: 'w1', t: 'end', s: 0.8, rh: 8 }, { x: 168, y: -6, w: 30, c: 'w4', t: 'end', s: 0.8, rh: 9 }, { x: 196, y: 6, w: 30, c: 'w1', s: 0.8, rh: 8 },
    { x: 218, y: 20, w: 46, c: 'w6', t: 'end', g: 0.46, rh: 13, rows: 3, cols: 4 }, { x: 178, y: 24, w: 38, c: 'w5', t: 'end', rh: 11, rows: 2, cols: 3 },
  ] };
  const TIER2 = { top: 14, base: 178, casas: [
    { x: 356, y: 40, w: 50, c: 'w4', t: 'end', rh: 11, rows: 2, cols: 4 }, { x: 296, y: 50, w: 72, c: 'w2', rows: 3, cols: 6, rh: 13, r: 'rd' }, { x: 256, y: 44, w: 48, c: 'w7', t: 'end', g: 0.42, rh: 14, rows: 3, cols: 4 },
    { x: 112, y: 40, w: 56, c: 'w1', t: 'end', g: 0.12, rh: 14, rows: 3, cols: 5, agua: 3, varanda: 1 }, { x: 164, y: 58, w: 52, c: 'w5', t: 'end', g: 0.44, rh: 16, rows: 3, cols: 4 },
    { x: 60, y: 36, w: 58, c: 'w1', t: 'end', g: 0.42, rh: 18, rows: 4, cols: 4, agua: 1 }, { x: 212, y: 76, w: 58, c: 'w1', t: 'end', g: 0.4, rh: 17, rows: 3, cols: 4, agua: 1 },
    { x: -26, y: 60, w: 92, c: 'w4', rows: 3, cols: 5, rh: 25, s: 1.15 },
    { x: 330, y: 88, w: 84, c: 'w3', t: 'end', g: 0.36, rh: 18, rows: 3, cols: 5, s: 1.1 }, { x: 266, y: 96, w: 72, c: 'w2', t: 'end', g: 0.4, rh: 18, rows: 3, cols: 5 },
    { x: 58, y: 96, w: 76, c: 'w6', t: 'end', g: 0.36, rh: 20, rows: 3, cols: 5, s: 1.1 }, { x: 128, y: 108, w: 92, c: 'w1', t: 'end', g: 0.3, rh: 24, rows: 3, cols: 6, s: 1.1, agua: 3 },
  ] };
  // the big near roofs, just under the terrace
  const PERTO = (x0, x1, y) => `<path class="rd" d="M${n(x0)} ${y + 60}V${y - 22}L-10 ${y - 26}L70 ${y + 8}V${y + 60}Z"/><path class="rf" d="M34 ${y + 60}V${y + 12}L74 ${y - 14}H214L252 ${y + 12}V${y + 60}Z"/>
    <path class="rd" d="M214 ${y - 14}L252 ${y + 12}V${y + 60}H${n(x1)}V${y - 2}H232Z"/><path class="rl" d="M74 ${y - 14}H214M${[92, 110, 128, 146, 164, 182, 200].map((x) => `${x} ${y - 11}L${n(x + (x - 144) * 0.2)} ${y + 40}`).join('M')}"/>
    ${box('w1', 92, y - 30, 10, 22)}${box('fr', 90, y - 32, 14, 3)}`;

  // The 28.
  const TRAM = `<path class="t-pole" d="M52-50L28-70"/><path class="t-roof" d="M10-47Q11-52 17-52H83Q89-52 90-47Z"/>
    <path class="t-band" d="M4-47H96V-24H4Z"/><path class="t-body" d="M3-26H97L95-9Q94-6 90-6H10Q6-6 5-9Z"/>
    ${[0, 1, 2, 3, 4].map((i) => box('t-win', 21 + i * 12, -43, 9.6, 15)).join('')}${box('t-win', 8, -43, 9.6, 34)}${box('t-win', 82.4, -43, 9.6, 34)}
    <text class="t-no" x="50" y="-10.500">28</text><circle class="t-roof" cx="30" cy="-5" r="4.800"/><circle class="t-roof" cx="70" cy="-5" r="4.800"/>`;

  // What the sky looks like out there. Her greeting keeps its own hours.
  const light = (d) => { const h = d.getHours() + d.getMinutes() / 60; return h < 6 || h >= 20 ? 'noite' : h < 10.5 ? 'manha' : h < 16.5 ? 'tarde' : 'pordosol'; };

  // The poster's layers, back to front, sized to this screen.
  function scene(W, H) {
    const s = Math.min(Math.max(W / 390, 0.75), H / 640, 1.5), ox = W / 2 - 195 * s, oy = H * 0.625 - 206 * s;
    const x0 = -ox / s - 10, x1 = Math.max((W - ox) / s + 10, Math.min(W, 560) / 0.62 + 40), low = (H - oy) / s, chao = 206;   // the terrace
    const band = (cls, art, a, b) => `<svg class="lx-l ${cls}" style="top:${n(oy - a * s)}px;height:${n((a + b) * s)}px;" viewBox="${n(-ox / s)} ${n(-a)} ${n(W / s)} ${n(a + b)}" preserveAspectRatio="none">${art}</svg>`;
    seed = 7;
    // On a wide screen the town simply goes on either side.
    const mais = (tier, dy, dh) => { let o = ''; const cs = ['w1', 'w4', 'w2', 'w3', 'w1', 'w5', 'w7'];
      for (let i = 0, x = -22; x > x0 - 60; i++) { const w = 44 + (i * 17) % 26; x -= w; o += casa({ x, y: dy + (i * 11) % 15, w: w + 2, c: cs[i % 7], t: i % 2 ? 'end' : 'hip', rh: 14, rows: 5, cols: 4, base: tier.base }); }
      if (dh != null) for (let i = 0, x = 402; x < x1; i++) { const w = 46 + (i * 19) % 24; o += casa({ x, y: dh + (i * 13) % 12, w: w + 2, c: cs[(i + 2) % 7], t: i % 2 ? 'hip' : 'end', rh: 14, rows: 4, cols: 4, base: tier.base }); x += w; }
      return o; };
    const tier = (t) => t.casas.map((c) => casa({ ...c, base: t.base })).join('');
    const roupa = casa({ x: -8, y: 400, w: 1, c: 'none', rows: 0, cols: 0, base: 400, rh: 0, roupa: [16, 58, 13] }).replace(/<path class="(none|rf)"[^>]*>/g, '');
    const grade = (() => { let d = ''; for (let x = Math.floor(x0 / 7) * 7; x < x1; x += 7) d += `M${x} ${chao - 24}V${chao}`; return d; })();
    const html = `<div class="lx-tudo"><div class="lx-sky"></div><div class="lx-cena">
      <div class="lx-sun" style="left:${n(ox + 294 * s)}px;top:${n(oy - 26 * s)}px;--s:${n(s)}"></div>
      ${band('lx-nuvens', `<path d="M206-150h76a9 9 0 0 0 0-18h-14a15 15 0 0 0-29-4a11 11 0 0 0-19 4h-14a9 9 0 0 0 0 18ZM318-112h58a7 7 0 0 0 0-14h-11a12 12 0 0 0-23-3a9 9 0 0 0-15 3h-9a7 7 0 0 0 0 14Z"/>`, 190, 0)}
      ${band('lx-city', `<path class="rio" d="M${n(x0 - 60)} 0H${n(x1 + 700)}V1600H${n(x0 - 60)}Z"/><path class="margem" d="M${n(x0 - 60)} 0V-3H${n(x1 + 400)}V0Z"/>
        <g class="luz">${[[7, 54], [15, 38], [23, 50], [31, 26]].map(([y, w], i) => `<path d="M${294 - w / 2 + (i % 2 ? 5 : -2)} ${y}h${w}"/>`).join('')}</g>
        <g class="fl"><path class="w1" d="${START}${VICENTE}${MOSTEIRO}V0H0Z"/><path class="rd" d="M46-84L58-83L124-73L128-68H46Z"/>${x0 < -12 ? `<path class="w4" d="M${n(x0 - 10)} 0V-36H4V0Z"/>` : ''}
          <path class="wn" d="M10.500-86V-94a3 3 0 0 1 6 0V-86ZM36.500-86V-94a3 3 0 0 1 6 0V-86Z"/>${janelas(48, -64, 76, 2, 12, 2.4, 4, 9)}${janelas(7, -76, 39, 2, 4, 2.8, 5, 11)}
          <path class="w4" d="M122 0V-40H192V0Z"/><path class="gr" d="M124-38V-52${COLINA}V-38Z"/><path class="w1" d="M155-38V-48${PANTEAO}V-38Z"/><path class="cu" d="M172-75C182-73 189-66 189-53H172Z"/><path class="fr" d="M153-55H191V-51H153Z"/>${janelas(156, -49, 32, 1, 5, 2.4, 5, 9)}
          <path class="w5" d="M189 0V-42${AMARELO}V0Z"/><path class="rd" d="M198-30L207-40H243L252-30ZM248-19L257-27H266L275-19ZM271-8L280.500-15L290-8Z"/>
          <path class="w1" d="M306 0${ESTEVAO}V0Z"/><path class="rd" d="M302-7L328-29L350-10.500V-6L328-24.500L305-5Z"/><path class="wn" d="M354-22V-29a3 3 0 0 1 6 0V-22ZM325-12a3 3 0 1 0 6 0a3 3 0 1 0-6 0Z"/><path class="fr" d="M306-4H350V-1.500H306ZM348-2H366V.5H348Z"/></g><g class="fl baixo">${box('w1', 306, -0.5, 58, 70)}${box('w5', 192, -0.5, 88, 14)}<path class="fr" d="M348-2H366V.5H348Z"/>${janelas(308, 5, 41, 2, 4, 3, 6.5, 14, 1)}${janelas(352, 4, 11, 2, 1, 3.4, 7, 14)}</g>`, 124, 70)}
      ${band('lx-line', `<path class="ln go" pathLength="1" d="${START}${CITY}"/>`, 124, 6)}
      ${band('lx-a', mais(TIER1, -34, 14) + tier(TIER1) + roupa, -TIER1.top + 10, TIER1.base)}
      ${band('lx-b', mais(TIER2, 46, 46) + tier(TIER2), -TIER2.top + 14, TIER2.base)}
      ${band('lx-c', PERTO(x0, x1, 166) + `<path class="gr" d="M${n(x1)} 230H262C252 206 268 190 284 190C284 168 306 158 322 168C330 148 362 146 372 164C384 156 ${n(x1)} 160 ${n(x1)} 160Z"/>`, -124, chao + 24)}
      ${band('lx-d', `<path class="rail" d="${grade}"/><path class="rail top" d="M${n(x0)} ${chao - 24}H${n(x1)}"/><path class="chao" d="M${n(x0)} ${chao}H${n(x1)}V${n(low + 300)}H${n(x0)}Z"/><path class="carril" d="M${n(x0)} ${chao + 9}H${n(x1)}M${n(x0)} ${chao + 15}H${n(x1)}"/>`, -chao + 27, low + 40)}
      <div class="lx-tram" style="top:${n(oy + (chao + 12) * s)}px;--w:${n(W)}px;--s:${n(s)}"><svg viewBox="0 -72 100 73" style="width:${n(140 * s)}px;height:${n(102.2 * s)}px;top:${n(-100.8 * s)}px">${TRAM}</svg></div>
      </div></div>`;
    const wy = oy + (chao + 16) * s;
    return { html, s, ox, oy, words: { top: wy, h: H - wy, left: Math.max(24, ox + 24 * s) }, sprig: { x: ox + 312 * s, y: oy + (chao + 1) * s, h: 104 * s } };
  }

  return { mark, scene, light, VB };
})();
