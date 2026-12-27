/* Forte — Lisboa.
   The launch greeting: one unbroken line crosses the screen and draws the
   city — the Panteão's dome, the castle on its hill, Cristo Rei, the bridge —
   with the sun going down behind it and the yellow 28 climbing the street in
   front. Then the line comes down and becomes the floor of the Up next card.

   One line, one sun, one tram. Anything added here has to beat leaving it out.

   Units: x runs 0–390 across a phone, heights are measured up from the river. */

const LISBOA = (() => {
  const n = (v) => +v.toFixed(1);
  const START = 0, END = 392;   // where the line leaves the river, and where it is back

  // M/L/Q/C with heights instead of y.
  const up = (list) => list.map(([c, ...a]) => c + a.map((v, i) => n(i % 2 ? -v : v)).join(' ')).join('');
  const walls = (x0, x1, h, k) => { const w = (x1 - x0) / (2 * k - 1), o = [];   // battlements: k teeth
    for (let i = 0; i < k; i++) { const x = x0 + 2 * i * w; o.push(['L', x, h], ['L', x, h + 5], ['L', x + w, h + 5], ['L', x + w, h]); } return o; };

  const LAND = up([
    // the Panteão
    ['L', 10, 0], ['L', 10, 34], ['L', 19, 34], ['L', 19, 47], ['C', 19, 63, 26, 72, 34, 74], ['L', 34, 82], ['Q', 37, 88, 37, 92], ['Q', 37, 88, 40, 82], ['L', 40, 74],
    ['C', 48, 72, 55, 63, 55, 47], ['L', 55, 34], ['L', 64, 34],
    // two roofs, then the castle on its hill
    ['L', 64, 17], ['L', 73, 27], ['L', 82, 17], ['L', 82, 30], ['L', 91.5, 40], ['L', 101, 30], ['C', 111, 32, 114, 50, 124, 58],
    ...walls(124, 142, 84, 3), ['L', 142, 72], ['L', 156, 72], ...walls(156, 180, 102, 3), ['L', 180, 72], ['L', 194, 72], ...walls(194, 212, 84, 3),
    ['L', 212, 58], ['C', 224, 46, 222, 0, 242, 0],
    // Cristo Rei
    ['L', 250, 0], ['L', 252.5, 31], ['L', 256.5, 31], ['L', 257.5, 44], ['L', 248, 45], ['L', 248, 49.5], ['L', 257.5, 50.5], ['C', 256.5, 60, 266.5, 60, 265.5, 50.5], ['L', 275, 49.5], ['L', 275, 45], ['L', 265.5, 44], ['L', 266.5, 31], ['L', 270.5, 31], ['L', 273, 0],
  ]);
  const BRIDGE = up([
    ['L', 280, 0], ['C', 298, 6, 307, 34, 312, 66], ['C', 320, 14, 346, 14, 354, 66], ['C', 359, 34, 368, 6, 386, 0], ['L', END, 0],
  ]);
  const CITY = LAND + BRIDGE;
  const LEGS = 'M312-66V0M354-66V0', DECK = 'M289-15H377';

  const VB = [START, -112, END, 114];   // the card's window on the drawing
  const mark = () => `<svg class="lx-mark" viewBox="${VB.join(' ')}" aria-hidden="true">
    <path class="ln-wash" d="M${START} 0${LAND}Z"/><path class="ln" d="M${START} 0${CITY}"/><path class="ln fine" d="${LEGS}${DECK}"/></svg>`;

  // The 28.
  const TRAM = `<path class="t-pole" d="M52-48L30-66"/><path class="t-roof" d="M9-46Q10-51 16-51H84Q90-51 91-46Z"/>
    <path class="t-body" d="M4-46H96V-13Q96-6 89-6H11Q4-6 4-13Z"/><path class="t-band" d="M4-46H96V-25H4Z"/>
    ${[0, 1, 2, 3, 4].map((i) => `<rect class="t-win" x="${9.5 + i * 16.8}" y="-42" width="13.500" height="13.500" rx="2"/>`).join('')}
    <text class="t-no" x="50" y="-10.500">28</text><circle class="t-roof" cx="27" cy="-5" r="5"/><circle class="t-roof" cx="73" cy="-5" r="5"/>`;

  // What the sky looks like out there. Her greeting keeps its own hours.
  const light = (d) => { const h = d.getHours() + d.getMinutes() / 60; return h < 6 || h >= 20 ? 'noite' : h < 10.5 ? 'manha' : h < 16.5 ? 'tarde' : 'pordosol'; };

  // The greeting's layers, back to front, sized to this screen.
  const SLOPE = 7;   // degrees; the street the tram climbs
  function scene(W, H) {
    const s = Math.min(Math.max(W / 390, 0.8), H / 560, 1.5), ox = W / 2 - 195 * s, oy = H * 0.55;
    const x0 = -ox / s - 10, x1 = (W - ox) / s + 10, low = (H - oy) / s;
    const tan = Math.tan(SLOPE * Math.PI / 180);
    const rua = (x) => low * 0.52 - (x - 195) * tan;   // the street
    const band = (cls, art, a, b) => `<svg class="lx-l ${cls}" style="top:${n(oy - a * s)}px;height:${n((a + b) * s)}px;transform-origin:0 ${n(a * s - oy)}px" viewBox="${n(-ox / s)} ${n(-a)} ${n(W / s)} ${n(a + b)}" preserveAspectRatio="none">${art}</svg>`;
    const hi = Math.min(rua(x1), rua(x0));
    const html = `<div class="lx-sky"></div>
      <div class="lx-sun" style="left:${n(ox + 333 * s)}px;top:${n(oy - 20 * s)}px;--s:${n(s)}"></div>
      ${band('lx-city', `<rect class="rio" x="${n(x0 - 60)}" y="0" width="${n(x1 - x0 + 700)}" height="1600"/><path class="fl" d="M${START} 0${LAND}Z"/>
        <g class="luz">${[[10, 78], [20, 58], [30, 38], [40, 18]].map(([y, w]) => `<path d="M${333 - w / 2} ${y}h${w}"/>`).join('')}</g>`, 110, 60)}
      ${band('lx-line', `<path class="ln go" pathLength="1" d="M${n(x0)} 0H${START}${CITY}"/><path class="ln fine" d="${LEGS}${DECK}"/><path class="ln tail" d="M${END} 0H${n(x1)}"/>`, 110, 6)}
      <div class="lx-tram" style="top:${n(oy + rua(-ox / s) * s)}px;--w:${n(W)}px;--s:${n(s)}"><svg viewBox="0 -70 100 72" style="width:${n(140 * s)}px;height:${n(100.8 * s)}px;top:${n(-97 * s)}px">${TRAM}</svg></div>
      ${band('lx-b', `<path class="rua" d="M${n(x0)} ${n(rua(x0))}L${n(x1)} ${n(rua(x1))}V${n(low + 300)}H${n(x0)}Z"/>`, -hi + 2, low + 60)}`;
    return { html, s, ox, oy, words: (oy - 100 * s) * 0.5 };
  }

  return { mark, scene, light, VB, SLOPE };
})();
