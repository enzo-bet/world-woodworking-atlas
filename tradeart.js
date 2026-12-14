/* World Woodworking Atlas: drawings for entries with no free picture. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const EM = { tool: "🔨", saw: "🪚", wood: "🪵", joint: "🧩", craft: "🎨" };
  const E = { big: h => `<text x="110" y="100" text-anchor="middle" font-size="64">🪚</text>` };
  function draw(k, x) {
    const name = String(x[0] || ""), h = hueOf(name);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><circle cx="110" cy="74" r="58" fill="hsl(${h} 45% 35%)" opacity=".35"/><text x="110" y="98" text-anchor="middle" font-size="60">${EM[k] || "🪚"}</text><text x="110" y="148" text-anchor="middle" font-size="${name.length > 28 ? 7.5 : 9}" font-weight="700" fill="#fbf7f0" font-family="Inter, sans-serif">${esc(name.length > 40 ? name.slice(0, 39) + "…" : name)}</text></svg>`;
  }
  window.TradeArt = { draw, E };
})();