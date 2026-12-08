/* Figures for the economics questions, drawn as small inline SVGs (the paper exam shows them as pictures). */
window.EC_FIG = (function () {
  const INK = "#d6e6ff", D = "#4de3ff", S = "#ff9ec8", DIM = "#6f86ad", GOLD = "#ffd166";
  const wrap = (w, h, body) => '<svg viewBox="0 0 ' + w + " " + h + '" xmlns="http://www.w3.org/2000/svg" font-family="VT323, monospace" font-size="13" fill="' + INK + '">' + body + "</svg>";
  const line = (a, b, c, d, col, w, dash) => '<line x1="' + a + '" y1="' + b + '" x2="' + c + '" y2="' + d + '" stroke="' + col + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="3 3"' : "") + "/>";
  const arrow = (a, b, c, d, col) => line(a, b, c, d, col, 2) + '<path d="M' + c + " " + d + " l" + (c > a ? -6 : c < a ? 6 : -3) + " " + (d > b ? -3 : d < b ? 6 : -4) + " l" + (c === a ? 6 : 0) + " 0" + '" stroke="' + col + '" stroke-width="2" fill="none"/>';

  /* Panels (a)-(d) of the midsem figure: one curve shifts, price and quantity move. */
  function panel(kind) {
    /* axes: price vertical at x=34, quantity horizontal at y=118 (origin bottom-left) */
    let b = '<path d="M34 8 V118 H196" stroke="' + INK + '" stroke-width="1.6" fill="none"/><text x="38" y="14" font-size="12">Price</text><text x="196" y="130" text-anchor="end" font-size="12">Q\'ty</text>';
    const dFall = (shift) => line(60 + shift, 22, 150 + shift, 100, D, 2);      /* a falling demand curve */
    const sRise = (shift) => line(60 + shift, 100, 150 + shift, 22, S, 2);      /* a rising supply curve */
    if (kind === "a") { b += dFall(0) + dFall(26) + sRise(0) + eq(105, 61, 118, 50, "Pe", "Pe*", "Qe", "Qe*") + lab(160, 100, "D", D) + lab(190, 78, "D*", D); }
    if (kind === "b") { b += dFall(0) + dFall(-26) + sRise(0) + eq(105, 61, 92, 72, "Pe", "Pe*", "Qe", "Qe*") + lab(158, 100, "D", D) + lab(124, 100, "D*", D); }
    if (kind === "c") { b += dFall(0) + sRise(0) + sRise(26) + lab(150, 22, "S", S) + lab(176, 22, "S*", S) + eq(105, 61, 118, 72, "Pe", "Pe*", "Qe", "Qe*"); }
    if (kind === "d") { b += dFall(0) + sRise(0) + sRise(-26) + lab(150, 22, "S", S) + lab(124, 22, "S*", S) + eq(105, 61, 92, 50, "Pe", "Pe*", "Qe", "Qe*"); }
    return wrap(210, 152, b + '<text x="110" y="148" font-size="12" text-anchor="middle" fill="' + GOLD + '">Panel (' + kind + ')</text>');
  }
  function lab(x, y, t, c) { return '<text x="' + x + '" y="' + y + '" fill="' + c + '" font-size="12">' + t + "</text>"; }
  function eq(x1, y1, x2, y2, p1, p2, q1, q2, rev) {
    return line(34, y1, x1, y1, DIM, 1, 1) + line(x1, y1, x1, 118, DIM, 1, 1) + line(34, y2, x2, y2, DIM, 1, 1) + line(x2, y2, x2, 118, DIM, 1, 1) +
      '<text x="30" y="' + (y1 + 4) + '" text-anchor="end" font-size="11">' + p1 + '</text><text x="30" y="' + (y2 + 4) + '" text-anchor="end" font-size="11">' + p2 + "</text>" +
      '<text x="' + x1 + '" y="128" text-anchor="middle" font-size="11">' + q1 + '</text><text x="' + x2 + '" y="128" text-anchor="middle" font-size="11">' + q2 + "</text>";
  }

  /* Q11-13: market with GH¢ prices 2..10 and quantities 100..500; equilibrium (300, 6). */
  function market() {
    const X = q => 40 + q * 0.36, Y = p => 118 - p * 10.4;
    let b = '<path d="M40 6 V118 H236" stroke="' + INK + '" stroke-width="1.6" fill="none"/><text x="46" y="9" font-size="12">Price (GH¢)</text><text x="238" y="143" text-anchor="end" font-size="12">Quantity</text>';
    [2, 4, 6, 8, 10].forEach(p => { b += line(40, Y(p), X(500), Y(p), DIM, 1, 1) + '<text x="36" y="' + (Y(p) + 4) + '" text-anchor="end" font-size="11">' + p + "</text>"; });
    [100, 200, 300, 400, 500].forEach(q => { b += line(X(q), Y(10), X(q), 118, DIM, 1, 1) + '<text x="' + X(q) + '" y="130" text-anchor="middle" font-size="11">' + q + "</text>"; });
    b += line(X(100), Y(2), X(500), Y(10), S, 2.2) + line(X(100), Y(10), X(500), Y(2), D, 2.2);
    b += '<circle cx="' + X(300) + '" cy="' + Y(6) + '" r="4.5" fill="' + GOLD + '"/>' + lab(X(500) - 34, Y(10) - 4, "Supply", S) + lab(X(500) - 40, Y(2) - 6, "Demand", D);
    return wrap(250, 150, b);
  }

  /* Q20-24: production possibilities frontier for clothing and food. */
  function ppf() {
    const X = f => 40 + f * 6.2, Y = c => 118 - c * 8.6, Fm = 28, Cm = 11.5;
    let pts = [];
    for (let t = 0; t <= 90; t += 3) { const a = t * Math.PI / 180; pts.push(X(Fm * Math.cos(a)) + "," + Y(Cm * Math.sin(a))); }
    const onA = Cm * Math.sqrt(1 - Math.pow(15 / Fm, 2)), onB = Cm * Math.sqrt(1 - Math.pow(25 / Fm, 2));
    let b = '<path d="M40 6 V118 H224" stroke="' + INK + '" stroke-width="1.6" fill="none"/><text x="44" y="12" font-size="12">Clothing</text><text x="224" y="132" text-anchor="end" font-size="12">Food</text>';
    b += '<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + D + '" stroke-width="2.2"/>';
    b += line(40, Y(onA), X(15), Y(onA), DIM, 1, 1) + line(X(15), Y(onA), X(15), 118, DIM, 1, 1) + line(40, Y(onB), X(25), Y(onB), DIM, 1, 1) + line(X(25), Y(onB), X(25), 118, DIM, 1, 1);
    b += '<text x="36" y="' + (Y(onA) + 4) + '" text-anchor="end" font-size="11">10</text><text x="36" y="' + (Y(onB) + 4) + '" text-anchor="end" font-size="11">5</text><text x="' + X(15) + '" y="130" text-anchor="middle" font-size="11">15</text><text x="' + X(25) + '" y="130" text-anchor="middle" font-size="11">25</text>';
    const dot = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + GOLD + '"/><text x="' + (x + 7) + '" y="' + (y - 3) + '" font-size="12" fill="' + GOLD + '">' + n + "</text>";
    b += dot(X(15), Y(onA), "A") + dot(X(25), Y(onB), "B") + dot(X(9), Y(5.2), "C") + dot(X(24), Y(11.3), "D");
    return wrap(250, 140, b);
  }
  return { panel, market, ppf };
})();
