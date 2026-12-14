// Each case study uses the same isometric coordinate system as the opening assembly.
const paths = {
  booking: "M12 16H52V52H12ZM12 27H52M22 10V21M42 10V21M24 39L30 45 42 33",
  lost: "M42 27A15 15 0 1 1 12 27A15 15 0 1 1 42 27ZM38 38L53 53M21 27H33M27 21V33",
  shop: "M8 12H16L23 40H48L54 21H19M29 50H30M44 50H45M29 31H43",
  attendance:
    "M20 5H44Q50 5 50 11V53Q50 59 44 59H20Q14 59 14 53V11Q14 5 20 5ZM28 11H36M29 53H35M21 21H43V45H21ZM21 28H43M26 18V23M38 18V23M27 36L31 40 38 33",
  cinema:
    "M9 15H55V25Q43 32 55 39V49H9V39Q21 32 9 25ZM36 17V22M36 29V34M36 41V47",
  jobs: "M9 20H55V50H9ZM23 20V13H41V20M9 29L32 36 55 29M32 33V40",
};
export function symbol(id) {
  return `<svg class="symbol" viewBox="0 0 100 80" aria-hidden="true"><g fill="none" stroke="currentColor"><path opacity=".3" d="M3 40L50 15 97 40 50 65ZM3 50L50 25 97 50 50 75Z"/><path class="sigil" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" transform="translate(18 2)" d="${paths[id] || paths.jobs}"/></g></svg>`;
}
export const shield = `<svg viewBox="0 0 240 150" class="shield" aria-label="Layers of defensive checks" role="img"><g stroke="currentColor" fill="none">
${[1, 0.86, 0.72, 0.58, 0.44, 0.3].map((s, i) => `<path style="--delay:${i * 85}ms" transform="translate(120 73) scale(${s})" d="M0 -66L60 -44V-8Q60 36 0 68Q-60 36 -60 -8V-44Z"/>`).join("")}
<path d="M113 73l5 5 10-11" stroke-width="2"/>
<path d="M0 73H100M140 73H240" stroke-dasharray="3 5"/></g></svg>`;
