const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
export const mark =
  '<path pathLength="1" d="M3 32V4L16 20 29 4V32H48Q58 32 58 25T48 18H44Q35 18 35 11T44 4H58" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>';
export const logo =
  '<svg viewBox="0 0 62 36" aria-hidden="true">' + mark + "</svg>";
// Isometric projection of an etched circuit surface. All traces end at pads or vias.
function deck(level) {
  let seed = 24 + level;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return `<g class="deck d${level}"><g transform="translate(360 ${287 + level * 114})">
 <path d="M-266 0V12L0 147 266 12V0" fill="url(#rim)" stroke="#bb927c"/>
 ${repeat(3, (i) => `<path d="M-266 ${3 * i + 2}l266 135 266 -135" stroke="#100f10" stroke-width="2"/>`)}
 <g transform="matrix(1 .508 -1 .508 0 0)">
 <rect x="-133" y="-133" width="266" height="266" fill="url(#slab)" stroke="#f3cdb1" stroke-width="1.3"/>
 <rect x="-130" y="-130" width="260" height="260" fill="url(#mesh)" stroke="#e4ddd5" stroke-opacity=".58"/>
 ${repeat(
   4,
   (k) => `<g transform="rotate(${90 * k})">
 ${repeat(25, (i) => {
   const x = -116 + i * 9.6,
     y = -78 - rand() * 38,
     bend = rand() * 13 + 5,
     c = rand() > 0.67 ? "#ffac68" : "#b2acaa";
   return `<path d="M${x} ${y} v${bend} L${x * 0.42} -${42 + rand() * 13}V-32" opacity="${0.25 + rand() * 0.68}" stroke="${c}" stroke-width="${rand() + 0.35}"/>
 <circle cx="${x}" cy="${y}" r="${rand() * 1.5 + 0.6}" fill="${c}"/>`;
 })}
 ${repeat(40, (i) => `<path d="M${i * 6 - 117} -129v${i % 5 ? 3 : 6}" stroke="#e9cbb2"/>`)}
 <circle cx="118" cy="118" r="5" stroke="#edbe92"/><circle cx="118" cy="118" r="2.4" fill="#fff0ca"/>
 ${repeat(6, (i) => `<rect x="${i * 11 - 32}" y="-119" width="7" height="13" fill="#19181a" stroke="#a29991"/>`)}
 </g>`,
 )}
 ${repeat(5, (i) => `<rect x="-${32 + i * 5}" y="-${32 + i * 5}" width="${64 + i * 10}" height="${64 + i * 10}" stroke="#ffb879" opacity="${1 - i * 0.16}"/>`)}
 <rect width="62" height="62" x="-31" y="-31" fill="#301d16" stroke="#ffd1a6"/>
 </g>
 ${repeat(
   2,
   (
     k,
   ) => `<g transform="scale(${k ? -1 : 1} 1)">${repeat(16, (i) => `<path d="M${i * 6 + 35} ${120 - i * 3.05}v5" stroke="#ffc287" stroke-width="2"/>`)}
 <path d="M0 135l266 -135" stroke="url(#edge)" stroke-width="2"/></g>`,
 )}
 </g></g>`;
}
export function system() {
  return `<svg class="machine" role="img" aria-label="The evolving system. A glowing core connects three layers of circuitry." viewBox="0 0 720 730" fill="none">
<defs>
<linearGradient id="slab" x2="1" y2="1"><stop stop-color="#575350" stop-opacity=".68"/><stop offset=".5" stop-color="#161719" stop-opacity=".95"/><stop offset="1" stop-color="#53463b" stop-opacity=".83"/></linearGradient>
<linearGradient id="rim"><stop stop-color="#75716c"/><stop offset=".48" stop-color="#403630"/><stop offset=".5" stop-color="#ffe3c4"/><stop offset=".52" stop-color="#38261d"/><stop offset="1" stop-color="#897264"/></linearGradient>
<linearGradient id="edge"><stop stop-color="#fff3c9"/><stop offset=".45" stop-color="#ff913e"/><stop offset="1" stop-color="#ffa678" stop-opacity=".15"/></linearGradient>
<radialGradient id="fire"><stop stop-color="#fff8c9"/><stop offset=".16" stop-color="#ffb04d" stop-opacity=".96"/><stop offset=".46" stop-color="#ff731e" stop-opacity=".45"/><stop offset="1" stop-color="#ff631c" stop-opacity="0"/></radialGradient>
<pattern id="mesh" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 12V0H12" stroke="#efe7e0" stroke-opacity=".24"/><circle r=".85" fill="#fff"/></pattern>
</defs>
<g stroke="currentColor" stroke-width=".8" opacity=".38">
${repeat(9, (i) => `<path d="M16 ${96 + i * 65}l688 350M704 ${96 + i * 65}L16 ${446 + i * 65}" stroke-dasharray="2 6"/>`)}
<ellipse cx="360" cy="379" rx="343" ry="175" stroke-dasharray="4 6"/><ellipse cx="360" cy="379" rx="331" ry="169" opacity=".55"/>
<path class="axis" pathLength="1" d="M360 20V712M94 140V571M626 140V571M50 379H670" stroke-dasharray="5 6"/>
${repeat(4, (i) => `<path d="M${i % 2 ? 660 : 60} ${i < 2 ? 99 : 619}h14m-7 -7v14" stroke-width="1.5"/>`)}
</g>
${[2, 1, 0].map(deck).join("")}
${repeat(
  2,
  (j) => `<g transform="translate(360 0) scale(${j ? -1 : 1} 1)">
${[0, 72, 159, 238, 266].map((x, i) => `<path d="M${x} ${423 - x * 0.508}v227" stroke="#ffb273" stroke-dasharray="${i % 2 ? "4 6" : "1 3"}"/>${repeat(3, (k) => `<circle cx="${x}" cy="${423 - x * 0.508 + k * 114}" r="13" fill="url(#fire)"/><circle cx="${x}" cy="${423 - x * 0.508 + k * 114}" r="2.7" fill="#fff6db"/>`)}`).join("")}</g>`,
)}
<ellipse cx="360" cy="282" rx="141" ry="70" fill="url(#fire)"/>
<g class="cube"><path d="M309 197v88m102-88v88M360 223v89" stroke="#ffbd82" stroke-dasharray="4 4"/>
<circle cx="360" cy="174" r="123" fill="url(#fire)"/>
<g stroke="#ffcf94" stroke-width="1.5" fill="#ff791a" fill-opacity=".29"><path d="M309 140l51-26 51 26v57l-51 26-51-26zM309 140l51 26 51-26M360 166v57"/><path d="M309 197l51-26 51 26M360 171v-57" stroke-dasharray="3 4"/>
${repeat(7, (i) => `<path d="M309 ${146 + i * 7}l51 26 51-26" stroke-width=".7" opacity=".5"/>`)}
</g><circle cx="360" cy="169" r="58" fill="url(#fire)"/><circle cx="360" cy="169" r="6" fill="#fffce5"/></g>
<g class="notes" stroke="currentColor" stroke-width=".85"><path d="M411 140l54-51h106M553 278l54-54h74M149 526l-46 48H20"/><g stroke="none" fill="currentColor"><text x="475" y="78">01 / CORE</text><text x="594" y="211">02 / LOGIC</text><text x="20" y="596">03 / DATA</text></g></g>
<circle class="origin" cx="360" cy="169" r="25" fill="url(#fire)"/></svg>`;
}
// Interpolate the same ordered points across the full chapter rail.
export function rail(svg) {
  const states = [
    [
      [50, 30],
      [50, 30],
      [50, 30],
      [50, 30],
      [50, 30],
      [50, 30],
    ],
    [
      [5, 30],
      [23, 30],
      [41, 30],
      [59, 30],
      [77, 30],
      [95, 30],
    ],
    [
      [10, 15],
      [10, 45],
      [50, 30],
      [90, 15],
      [90, 45],
      [50, 30],
    ],
    [
      [5, 30],
      [23, 15],
      [41, 45],
      [59, 15],
      [77, 45],
      [95, 30],
    ],
    [
      [12, 15],
      [88, 15],
      [12, 30],
      [88, 30],
      [12, 45],
      [88, 45],
    ],
    [
      [10, 30],
      [30, 47],
      [52, 12],
      [52, 47],
      [72, 47],
      [93, 12],
    ],
    [
      [50, 5],
      [80, 16],
      [73, 41],
      [50, 56],
      [27, 41],
      [20, 16],
    ],
    [
      [10, 30],
      [50, 5],
      [90, 30],
      [50, 55],
      [10, 30],
      [90, 30],
    ],
    [
      [10, 12],
      [10, 48],
      [50, 12],
      [50, 48],
      [90, 12],
      [90, 48],
    ],
    [
      [15, 50],
      [15, 10],
      [40, 35],
      [65, 10],
      [65, 50],
      [85, 50],
    ],
    [
      [2, 44],
      [2, 16],
      [15, 32],
      [28, 16],
      [28, 44],
      [47, 44],
    ],
  ];
  svg.innerHTML =
    '<polyline fill="none" stroke="currentColor" stroke-width="2"/>' +
    repeat(6, () => '<circle r="3" fill="currentColor"/>') +
    '<g transform="translate(-1 12)">' +
    mark +
    "</g>";
  return (value) => {
    const i = Math.floor(value),
      t = value - i;
    const pts = states[i].map((a, k) =>
      a.map((v, j) => v + (states[Math.min(10, i + 1)][k][j] - v) * t),
    );
    svg.firstChild.setAttribute("points", pts.join(" "));
    pts.forEach(([x, y], k) => {
      const el = svg.children[k + 1];
      el.setAttribute("cx", x);
      el.setAttribute("cy", y);
    });
    svg.lastChild.style.opacity = Math.max(0, value - 9);
  };
}
