/* Economics question bank: turns the rows pushed by q_mid.js, q_trial.js, q_sample.js and q_study.js into the objects the game expects.
   Row = [topic, difficulty 1-5, stem, correct, [wrong...], explanation, source, figureSvg?]. Options are shuffled at play time (x:1). */
window.EC_TOPICS = [
  /* past papers first, played in paper order; then the lecture topics */
  ["midsem", "Past paper: ECON 151 midsem"], ["trial", "Trial questions (lectures)"], ["sample", "Sample trial questions"],
  ["scarcity", "Scarcity, choice & opportunity cost"], ["posnorm", "Positive vs normative"], ["micro", "Micro vs macro & principles"],
  ["factors", "Factors of production"], ["systems", "Economic systems"], ["ppf", "Production possibilities"],
  ["demand", "Demand"], ["supply", "Supply"], ["equil", "Market equilibrium"], ["elast", "Elasticity"], ["controls", "Price controls"], ["models", "Models & methods"],
];
(function () {
  const seen = new Set(), out = [];
  (window.EC_ROWS || []).forEach(r => {
    const [t, d, stem, c, wrong, e, s, fig, k] = r;
    const key = stem + "|" + c; if (seen.has(key)) return; seen.add(key);
    const w = []; (wrong || []).forEach(x => { if (x !== c && !w.includes(x)) w.push(x); });
    if (w.length < 2) return;
    const id = "E" + String(out.length + 1).padStart(4, "0"), nb = (window.EC_NOTE_BY_KEY || {})[key];
    if (nb) { window.EC_NOTES = window.EC_NOTES || {}; window.EC_NOTES[id] = nb; }
    const b = [["t", stem]]; if (fig) b.push(["svg", fig]);
    out.push({ id, t, d, y: "m", b, o: [c].concat(w.slice(0, 4)), a: 0, e: e || "", p: "d", n: "", s: s || "", x: 1, k: k || null });
  });
  window.EC_QUESTIONS = out;
})();
