/* Forte — Lisboa.
   The launch greeting: one fine line runs across the screen and draws the
   city as it stands from the miradouro in Graça, looking south-west —
   Panteão, São Vicente, the castle, Cristo Rei over the river, the bridge.
   The rooftops of Alfama come up under it, the 28 goes by, and then the
   whole city folds down onto the floor of the Up next card, beside the sprig.

   Everything is drawn here, in units: x runs 0–390 across a phone, and
   heights are measured up from the waterline. The card uses the same line. */

const LISBOA = (() => {
  // A pen that thinks in heights above the river.
  const n = (v) => +v.toFixed(1);
  const pen = (d = '') => {
    const p = {
      m: (x, h) => { d += `M${n(x)} ${n(-h)}`; return p; },
      l: (...a) => { for (let i = 0; i < a.length; i += 2) d += `L${n(a[i])} ${n(-a[i + 1])}`; return p; },
      q: (a, b, x, h) => { d += `Q${n(a)} ${n(-b)} ${n(x)} ${n(-h)}`; return p; },
      c: (a, b, c, e, x, h) => { d += `C${n(a)} ${n(-b)} ${n(c)} ${n(-e)} ${n(x)} ${n(-h)}`; return p; },
      // a tiled roof over a small house
      house: (x0, x1, h, r) => p.l(x0, h, x0 + (x1 - x0) * 0.22, h + r, x1 - (x1 - x0) * 0.22, h + r, x1, h),
      // battlements
      wall: (x0, x1, h) => {
        const k = Math.max(2, Math.round((x1 - x0 + 2.6) / 5.6)), w = (x1 - x0 - (k - 1) * 2.6) / k;
        for (let i = 0; i < k; i++) { const x = x0 + i * (w + 2.6); p.l(x, h, x, h + 3, x + w, h + 3, x + w, h); }
        return p;
      },
      tree: (x0, x1, h) => { const w = x1 - x0; return p.c(x0 - w * 0.12, h + w * 0.42, x0 + w * 0.3, h + w * 0.72, x0 + w * 0.5, h + w * 0.6).c(x0 + w * 0.8, h + w * 0.74, x1 + w * 0.12, h + w * 0.36, x1, h); },
      get d() { return d; },
    };
    return p;
  };

  // The skyline, left to right. Each part picks the pen up where the last
  // one left it, so together they are one unbroken line.
  const PARTS = {
    left: [-8, 6, (p) => p.house(-8, 6, 20, 5)],
    panteao: [6, 60, (p) => p.l(6, 37, 4, 37, 4, 40, 15, 40, 15, 43, 17.5, 43, 17.5, 53, 16, 53, 16, 55.5, 17.5, 55.5)
      .c(18, 68, 24, 76, 30, 77.5).l(30, 85).q(30.5, 89.5, 33, 90.5).l(33, 96, 33, 90.5).q(35.5, 89.5, 36, 85).l(36, 77.5)
      .c(42, 76, 48, 68, 48.5, 55.5).l(50, 55.5, 50, 53, 48.5, 53, 48.5, 43, 51, 43, 51, 40, 62, 40, 62, 37, 60, 37)],
    casas1: [60, 73, (p) => p.house(60, 73, 23, 5)],
    vicente: [73, 108, (p) => p.l(73, 52, 72, 52, 72, 54.5, 73.5, 54.5).q(74, 61, 77.5, 62.5).l(77.5, 68, 77.5, 62.5).q(81, 61, 81.5, 54.5).l(83, 54.5, 83, 52, 82, 52, 82, 44, 99, 44, 99, 52, 98, 52, 98, 54.5, 99.5, 54.5)
      .q(100, 61, 103.5, 62.5).l(103.5, 68, 103.5, 62.5).q(107, 61, 107.5, 54.5).l(109, 54.5, 109, 52, 108, 52)],
    casas2: [108, 126, (p) => p.house(108, 118, 27, 5).house(118, 126, 36, 4)],
    mata1: [126, 141, (p) => p.l(126, 46).tree(126, 134, 46).tree(134, 141, 55)],
    castelo: [141, 226, (p) => p.l(141, 72).wall(141, 153, 84).l(153, 75).wall(153, 166, 73).l(166, 80).wall(166, 180, 93).l(180, 80).wall(180, 193, 76)
      .l(193, 84).wall(193, 206, 99).l(206, 84).wall(206, 215, 74).wall(215, 226, 82)],
    mata2: [226, 244, (p) => p.l(226, 60).tree(226, 236, 58).l(236, 49).tree(236, 244, 48)],
    casas3: [244, 272, (p) => p.house(244, 252, 38, 4).house(252, 259, 29, 4).house(259, 266, 19, 4).house(266, 272, 9, 3)],
  };
  const names = Object.keys(PARTS);
  const solid = (k) => { const [a, b, f] = PARTS[k]; const p = pen().m(a, -2); f(p); return p.l(b, -2).d + 'Z'; };
  const skyline = (() => { const p = pen().m(-8, 0); names.forEach((k) => PARTS[k][2](p)); return p.l(272, 0).d; })();
  const flag = 'M199.5-102V-113.500l8 2.200-8 2.800';

  // Across the river: the bank at Almada, Cristo Rei on his gate, and the bridge.
  const bank = pen().m(262, 2).c(266, 14, 270, 19, 280, 19).c(294, 19, 300, 12, 316, 9).c(346, 6, 372, 7, 400, 4).d;
  const cristo = pen().m(278, 18).l(278.6, 40, 277.4, 40, 277.4, 42, 281, 42, 281.4, 51, 274.6, 53, 274.6, 55, 281.4, 55).q(281, 59.500, 283, 59.500).q(285, 59.500, 284.600, 55).l(291.4, 55, 291.4, 53, 284.6, 51, 285, 42, 288.6, 42, 288.6, 40, 287.4, 40, 288, 18).d;
  const arch = pen().m(281.4, 18).l(281.4, 33).q(283, 36, 284.6, 33).l(284.6, 18).d;
  const T = [312, 370], DECK = 19, TOP = 62;
  const sag = (x) => { const u = (x - (T[0] + T[1]) / 2) / ((T[1] - T[0]) / 2); return DECK + 3 + (TOP - DECK - 3) * u * u; };
  const ponte = {
    deck: `M262 ${-DECK}H418M266 ${-DECK + 2.6}H414`,
    cable: `M264 ${-DECK}Q292 ${-DECK - 10} ${T[0]} ${-TOP}Q341 ${n(-DECK * 2 - 6 + TOP)} ${T[1]} ${-TOP}Q390 ${-DECK - 10} 418 ${-DECK}`,
    towers: T.map((x) => `M${x - 2.4} 1L${x - 1.6} ${-TOP}M${x + 2.4} 1L${x + 1.6} ${-TOP}M${x - 1.8} ${-TOP}H${x + 1.8}M${x - 1.7} -50L${x + 1.9} -36M${x + 1.7} -50L${x - 1.9} -36M${x - 1.900} -36H${x + 1.9}`).join(''),
    hangers: (() => { let d = ''; for (let x = T[0] + 6; x < T[1] - 3; x += 5.8) d += `M${n(x)} ${-DECK}V${n(-sag(x))}`;
      for (let i = 1; i < 7; i++) { const h = DECK + (TOP - DECK) * Math.pow(1 - i / 7, 1.6) * 0.92; d += `M${n(T[0] - i * 6.4)} ${-DECK}V${n(-h)}M${n(T[1] + i * 6.4)} ${-DECK}V${n(-h)}`; } return d; })(),
  };
  // Inside the landmarks: the dome's ribs, belfries, the façade, the castle gate.
  const detail = 'M17.500-55.500H48.500M17.500-43H48.500M30-77.500C26-72 24.500-64 24.500-55.500M36-77.500C40-72 41.500-64 41.500-55.500M33-77.500V-55.500M22-53V-46M27.500-53V-46M33-53V-46M38.500-53V-46M44-53V-46M6-37H60M28-6V-22Q33-28 38-22V-6M12-16V-26M54-16V-26'
    + 'M73-44H108M73-34H108M76-47V-50M79-47V-50M102-47V-50M105-47V-50M86-10V-18Q90.500-23 95-18V-10M86-28V-32M90.500-28V-32M95-28V-32M77.500-28V-32M103.500-28V-32'
    + 'M147-76V-79M173-83V-87M199.500-88V-92M220.500-74V-77M184-60V-66Q187-70 190-66V-60M153-62H226';

  // One city, always the same: a small fixed-seed shuffle.
  const seeded = (s) => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

  // The houses that climb the castle hill.
  const casario = () => {
    const r = seeded(28); let s = '';
    const band = (h, a, b) => { for (let x = a; x < b;) { const w = 7 + r() * 6, y = h + r() * 4 - 2, c = 1 + Math.floor(r() * 5);
      s += `<path class="w${c}" d="M${n(x)} 4V${n(-y)}H${n(x + w)}V4Z"/><path class="rf" d="M${n(x - 0.7)} ${n(-y)}L${n(x + 1.6)} ${n(-y - 3.4)}H${n(x + w - 1.6)}L${n(x + w + 0.7)} ${n(-y)}Z"/>`;
      for (let i = 0; i < 2; i++) s += `<rect class="wn${r() < 0.6 ? ' lt' : ''}" x="${n(x + 1.7 + i * (w - 5.200))}" y="${n(-y + 2.3)}" width="1.700" height="2.600"/>`;
      x += w + (r() < 0.25 ? 3 : 0.3); } };
    band(47, 138, 226); band(37, 130, 238); band(27, 112, 246); band(17, 60, 254); band(8, -8, 262);
    return s;
  };

  // Alfama, closer: walls, tiled roofs, windows with shutters open, an odd dormer.
  const rua = (seed, a, b, top, base, wmin, wmax, fl, haze) => {
    const r = seeded(seed); let s = '', c0 = 0;
    for (let x = a; x < b;) {
      const w = wmin + r() * (wmax - wmin), t = top(x + w / 2) + (r() - 0.5) * fl * 0.9, rh = fl * (0.5 + r() * 0.22);
      let c = 1 + Math.floor(r() * 5); if (c === c0) c = c % 5 + 1; c0 = c;
      s += `<path class="w${c}" d="M${n(x)} ${base}V${n(t)}H${n(x + w)}V${base}Z"/>`;
      s += `<path class="sh" d="M${n(x + w * 0.8)} ${base}V${n(t)}H${n(x + w)}V${base}Z"/><path class="sh" d="M${n(x)} ${n(t)}H${n(x + w)}V${n(t + fl * 0.09)}H${n(x)}Z"/>`;
      const o = fl * 0.09, k = fl * 0.42;
      if (r() < 0.5) s += `<path class="w1" d="M${n(x + w * 0.7)} ${n(t)}V${n(t - rh - fl * 0.28)}h${n(fl * 0.2)}V${n(t)}Z"/>`;
      s += `<path class="rf" d="M${n(x - o)} ${n(t)}L${n(x + k)} ${n(t - rh)}H${n(x + w - k)}L${n(x + w + o)} ${n(t)}Z"/><path class="rl" d="M${n(x + k)} ${n(t - rh)}H${n(x + w - k)}"/>`;
      if (w > wmax * 0.72) { const u = x + w * 0.36, q = fl * 0.34; s += `<path class="w1" d="M${n(u)} ${n(t - rh * 0.2)}V${n(t - rh * 0.72)}h${n(q)}V${n(t - rh * 0.2)}Z"/><path class="rf" d="M${n(u - 1)} ${n(t - rh * 0.7)}L${n(u + q / 2)} ${n(t - rh * 1.12)}L${n(u + q + 1)} ${n(t - rh * 0.7)}Z"/><rect class="wn lt" x="${n(u + q * 0.28)}" y="${n(t - rh * 0.62)}" width="${n(q * 0.44)}" height="${n(rh * 0.36)}"/>`; }
      const cols = Math.max(2, Math.round(w / (fl * 0.62))), ww = fl * 0.22, wh = fl * 0.44;
      for (let y = t + fl * 0.3, f = 0; y + wh < base && f < 6; y += fl * 0.88, f++) {
        for (let i = 0; i < cols; i++) {
          const wx = x + (w * (i + 0.5)) / cols - ww / 2;
          s += `<rect class="fr" x="${n(wx - ww * 0.22)}" y="${n(y - ww * 0.22)}" width="${n(ww * 1.44)}" height="${n(wh + ww * 0.22)}"/><rect class="wn${r() < 0.42 ? ' lt' : ''}" x="${n(wx)}" y="${n(y)}" width="${n(ww)}" height="${n(wh)}"/>`;
          if (fl > 24 && f % 2 === 0) s += `<path class="ir" d="M${n(wx - ww * 0.5)} ${n(y + wh)}h${n(ww * 2)}m0 ${n(-fl * 0.15)}h${n(-ww * 2)}v${n(fl * 0.15)}m${n(ww * 0.5)} 0v${n(-fl * 0.15)}m${n(ww * 0.5)} 0v${n(fl * 0.15)}m${n(ww * 0.5)} 0v${n(-fl * 0.15)}m${n(ww * 0.5)} 0v${n(fl * 0.15)}"/>`;
        }
      }
      if (haze) s += `<path class="hz" d="M${n(x)} ${base}V${n(t)}L${n(x + k)} ${n(t - rh)}H${n(x + w - k)}L${n(x + w)} ${n(t)}V${base}Z"/>`;
      if (r() < 0.26) for (const [dx, g] of [[0, 1], [fl * 0.34, 0.74]]) { const R = fl * 0.23 * g, tx = x + w + dx, ty = t + fl * 0.9, hh = fl * 1.9 * g;   // cypresses
        s += `<path class="tree" d="M${n(tx - R)} ${n(ty + fl)}V${n(ty)}C${n(tx - R * 1.3)} ${n(ty - hh * 0.45)} ${n(tx - R * 0.5)} ${n(ty - hh * 0.8)} ${n(tx)} ${n(ty - hh)}C${n(tx + R * 0.5)} ${n(ty - hh * 0.8)} ${n(tx + R * 1.3)} ${n(ty - hh * 0.45)} ${n(tx + R)} ${n(ty)}V${n(ty + fl)}Z"/>`; }
      if (fl > 24 && r() < 0.55) { const y = n(t + fl * 1.98), q = w / 9; s += `<path class="fio" d="M${n(x + q)} ${y}Q${n(x + w / 2)} ${n(y + 3)} ${n(x + w - q)} ${y}"/>`;
        for (let i = 0; i < 5; i++) s += `<path class="w${[1, 4, 3, 1, 5][i]}" d="M${n(x + q * (1.7 + i * 1.2))} ${n(y + 1.6)}h${n(q * 0.85)}v${[8, 6, 9, 7, 6][i]}h${n(-q * 0.85)}Z"/>`; }
      x += w;
    }
    return s;
  };

  // The 28.
  const tram = `<g class="tram">
    <path class="t-pole" d="M54-47L22-66"/><path class="t-dark" d="M10-46.500Q12-51 20-51H76Q84-51 86-46.500Z"/>
    <path class="t-cream" d="M5-46.500H91V-24H5Z"/><path class="t-yel" d="M4-25H92L90-7.500Q89-5 86-5H10Q7-5 6-7.500Z"/>
    <path class="t-line" d="M4.500-22.500H91.500M8-10.500H88"/>
    ${[0, 1, 2, 3, 4].map((i) => `<rect class="t-win" x="${20.5 + i * 11.4}" y="-42" width="9" height="14" rx="1.500"/>`).join('')}
    <path class="t-win" d="M8-42H17V-28H8ZM79-42H88V-28H79Z"/>
    <rect class="t-sign" x="37" y="-55" width="22" height="9.500" rx="1.500"/><text class="t-no" x="48" y="-47.200">28</text>
    <circle class="t-lamp" cx="90.500" cy="-16" r="2.400"/>
    <path class="t-dark" d="M18-5H78V-2.500H18Z"/><circle class="t-dark" cx="30" cy="-3.200" r="4.200"/><circle class="t-dark" cx="66" cy="-3.200" r="4.200"/></g>`;

  const bird = (x, y, k, i) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="bird" style="--i:${i}"><path d="M-9.200-2.300C-6-3.900-2.800-3.200 0 .3 2.800-3.200 6-3.900 9.200-2.300"/></g></g>`;

  // What the time of day looks like out there. Her greeting keeps its own hours.
  const light = (d) => { const h = d.getHours() + d.getMinutes() / 60; return h < 6 || h >= 20 ? 'noite' : h < 10.5 ? 'manha' : h < 16.5 ? 'tarde' : 'pordosol'; };

  // The line itself, for the greeting and for the card.
  const linework = (pl) => `<path class="ln-wash" d="${skyline}Z"/>
    <path class="ln city" ${pl} d="${skyline}"/><path class="ln bk" ${pl} d="${bank}"/><path class="ln cr" ${pl} d="${cristo}"/>
    <path class="ln br" ${pl} d="${ponte.cable}"/><path class="ln br2" d="${ponte.towers}"/><path class="ln br2" d="${ponte.deck}"/>
    <path class="ln fine" d="${ponte.hangers}"/><path class="ln fine" d="${detail}"/><path class="ln fine" d="${flag}"/>`;

  const VB = [-6, -116, 430, 118];   // the card's window on the drawing
  const mark = () => `<svg class="lx-mark" viewBox="${VB.join(' ')}" aria-hidden="true">${linework('')}</svg>`;

  // The greeting's layers, back to front, sized to this screen.
  function scene(W, H) {
    const s = Math.min(Math.max(W / 390, 0.8), H / 560, 1.45), ox = W / 2 - 195 * s, oy = H * 0.565;
    const x0 = -ox / s - 8, x1 = (W - ox) / s + 8, low = (H - oy) / s;
    // Each layer is only as tall as what is drawn on it: less to paint and to hold.
    const band = (cls, art, up, dn) => `<svg class="lx-l ${cls}" style="top:${n(oy - up * s)}px;height:${n((up + dn) * s)}px;transform-origin:0 ${n(up * s - oy)}px" viewBox="${n(-ox / s)} ${n(-up)} ${n(W / s)} ${n(up + dn)}" preserveAspectRatio="none">${art}</svg>`;
    // Small things that keep moving get an element each.
    const bit = (cls, x, y, bx, by, w, h, art) => `<svg class="${cls}" style="left:${n(ox + (x + bx) * s)}px;top:${n(oy + (y + by) * s)}px;width:${n(w * s)}px;height:${n(h * s)}px" viewBox="${bx} ${by} ${w} ${h}">${art}</svg>`;
    const wide = x0 < -14;
    const ledge = Math.min(246, low - 34);
    const street = ledge - 26;
    const hillA = (x) => 18 + 26 / (1 + Math.exp(-(x - 238) / 16)) - 12 * Math.exp(-(((x - 120) / 90) ** 2));
    const hillB = (x) => street - 96 + 15 * Math.sin(x / 74 + 0.6);
    const hillM = (x) => (hillA(x) + street - 96) / 2 + 9 * Math.sin(x / 58 + 2.4);
    const far = `<defs><linearGradient id="lx-rio" x1="0" y1="0" x2="0" y2="56" gradientUnits="userSpaceOnUse"><stop class="g1" offset="0"/><stop class="g2" offset="1"/></linearGradient></defs>
      <rect fill="url(#lx-rio)" x="${n(x0 - 60)}" y="0" width="${n(x1 - x0 + 420)}" height="1400"/>
      <path class="almada" d="${bank}L402 2Z"/>${x1 > 418 ? `<path class="almada" d="M400 0Q440-10 500-9T${n(x1)}-14V2H400Z"/>` : ''}
      <path class="cristo" fill-rule="evenodd" d="${cristo}Z${arch}Z"/>
      <path class="ponte" d="${ponte.deck}${ponte.towers}${ponte.cable}"/>
      <g transform="translate(296 16)"><path class="b1" d="M0 0H20L18 4H2.500Z"/><path class="b2" d="M3.500 0V-3.500H15.500V0ZM6-3.500V-5.500H12V-3.500Z"/></g>`;
    const glint = [[6, 40], [11, 28], [16.5, 34], [22, 18], [28, 24]].map(([y, w], i) => `<path d="M${(i % 2 ? 4 : -3) - w / 2} ${y}h${w}"/>`).join('');
    const tint = { panteao: 'stone1', vicente: 'stone1', castelo: 'stone2', mata1: 'tree', mata2: 'tree' };
    const city = `${wide ? `<g class="fl" style="--x:0">${rua(5, x0, -6, () => -22, 60, 11, 18, 9)}</g>` : ''}${x1 > 430 ? `<g class="fl" style="--x:.9">${rua(9, 424, x1, () => -20, 60, 11, 18, 9)}</g>` : ''}
      ${names.map((k) => `<path class="fl ${tint[k] || 'w2'}" style="--x:${n(Math.max(0, PARTS[k][0]) / 272)}" d="${solid(k)}"/>`).join('')}
      <path class="fl tree" style="--x:.5" d="M112 4V-30Q140-60 160-62H222Q250-44 262 4Z"/>`;
    const st = (x) => street - (x - 195) * 0.05;   // the street climbs a little
    const front = `<path class="rua" d="M${n(x0)} ${n(st(x0) - 5)}L${n(x1)} ${n(st(x1) - 5)}V${n(low + 80)}H${n(x0)}Z"/>
      <path class="trilho" d="M${n(x0)} ${n(st(x0) + 0.8)}L${n(x1)} ${n(st(x1) + 0.8)}M${n(x0)} ${n(st(x0) + 6)}L${n(x1)} ${n(st(x1) + 6)}"/>
      <path class="fio" d="M${n(x0)} ${n(st(x0) - 67)}L${n(x1)} ${n(st(x1) - 67)}"/>`;
    const wall = `<defs><pattern id="lx-az" width="30" height="30" patternUnits="userSpaceOnUse" y="${n(ledge + 10)}">
        <rect class="z0" width="30" height="30"/><path class="z1" d="M0 0Q15 3 15 15Q3 15 0 0ZM30 0Q27 15 15 15Q15 3 30 0ZM30 30Q15 27 15 15Q27 15 30 30ZM0 30Q3 15 15 15Q15 27 0 30Z"/>
        <path class="z2" d="M15 0L18.500 3.500L15 7L11.500 3.500ZM15 23L18.500 26.500L15 30L11.500 26.500ZM0 15L3.500 11.500L7 15L3.500 18.500ZM23 15L26.500 11.500L30 15L26.500 18.500Z"/><circle class="z3" cx="15" cy="15" r="2.300"/><path class="z4" d="M0 0H30M0 0V30"/></pattern></defs>
      <rect x="${n(x0)}" y="${n(ledge + 8)}" width="${n(x1 - x0)}" height="${n(low - ledge + 90)}" fill="url(#lx-az)"/>
      <rect class="cap2" x="${n(x0)}" y="${n(ledge + 8)}" width="${n(x1 - x0)}" height="5"/><rect class="cap" x="${n(x0)}" y="${n(ledge)}" width="${n(x1 - x0)}" height="9"/>`;
    const html = `<div class="lx-sky"></div><div class="lx-stars"></div>
      <div class="lx-sun" style="left:${n(ox + 341 * s)}px;top:${n(oy - 24 * s)}px;--s:${n(s)}"></div>
      ${band('lx-far', far, 66, 60)}${bit('glint', 341, 0, -30, 0, 60, 34, glint)}
      ${band('lx-city', city, 122, 8)}${band('lx-casa', casario(), 60, 8)}${band('lx-line', linework('pathLength="1"'), 122, 8)}
      ${bit('lx-birds', 118, -166, -40, -20, 80, 44, bird(0, 0, 1, 0) + bird(22, 12, 0.72, 1) + bird(-26, 16, 0.6, 2))}
      ${band('lx-a', rua(14, x0 - 4, x1, hillA, street - 20, 17, 28, 14, true), 30, street - 20)}
      ${band('lx-m', rua(77, x0 - 12, x1, hillM, street + 30, 27, 42, 20), 0, street + 30)}
      ${band('lx-b', rua(31, x0 - 20, x1, hillB, street + 50, 44, 70, 30), 170 - street, street + 50)}
      ${band('lx-s', front, 100 - street, ledge + 60)}
      <div class="lx-tram" style="top:${n(oy + (st(-ox / s) + 3.6) * s)}px;--w:${n(W)}px;--s:${n(s)}">${bit('', -ox / s, -oy / s, 0, -68, 96, 70, tram)}</div>
      ${band('lx-w', wall, -ledge, low + 20)}`;
    // where the waterline sits, and where the sprig stands on the ledge
    return { html, s, ox, oy, words: (oy - 112 * s) / 2, sprig: { x: ox + 298 * s, y: oy + (ledge + 1) * s, h: 130 * s } };
  }

  return { mark, scene, light, VB };
})();
