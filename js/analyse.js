/* Works out WHY an option is wrong: names what each option means (glossary, phrases) and compares it with the answer. */
window.Analyse = (function () {
  "use strict";
  const norm = s => String(s || "").toLowerCase().replace(/[’]/g, "'").replace(/[.?!]+$/, "").trim();
  const G = () => window.EC_GLOSS || {}, PH = () => window.EC_PHRASES || {}, BASIC = () => window.EC_BASIC || {};
  const num = s => { const m = /^[−-]?\s*[\d][\d\s,.]*$/.exec(String(s).trim()); return m ? parseFloat(String(s).replace(/[−]/g, "-").replace(/[\s,]/g, "")) : null; };
  /* a one-line meaning for an option, or null */
  function label(text) {
    const t = norm(text), ph = PH()[t];
    if (ph) return "“" + text + "” means: " + ph + ".";
    const g = G()[t]; if (g && g.m) return "“" + text + "” means: " + g.m + ".";
    const words = t.split(/[\s,;:()/]+/).filter(Boolean), found = [];
    words.forEach(w => { const e = G()[w]; if (e && !BASIC()[w] && found.length < 2 && !found.some(f => f.m === e.m)) found.push({ w, m: e.m }); });
    if (found.length && words.length <= 6) return "“" + text + "”: " + found.map(f => f.w + " = " + f.m).join("; ") + ".";
    return null;
  }
  function whyWrong(correct, picked) {
    const nc = num(correct), np = num(picked);
    if (nc != null && np != null && np !== 0 && nc !== 0 && Math.abs(1 / np - nc) < 0.02 * Math.abs(nc)) return "your value (" + picked + ") is the ratio upside down. Put the change in QUANTITY on top and the change in the other variable below: the answer is " + correct + ".";
    if (nc != null && np != null && np === -nc) return "your value (" + picked + ") has the wrong sign. Check whether quantity and the other variable moved in the same or opposite directions: the answer is " + correct + ".";
    if (nc != null && np != null) return "your value (" + picked + ") does not come out of the working. Recompute step by step: the answer is " + correct + ".";
    const lp = label(picked), lc = label(correct);
    if (lp && lc) return lp + " The answer is different: " + lc;
    if (lp) return lp + " That does not match what the question asks; the answer is “" + correct + "”.";
    return null;
  }
  return { label, whyWrong };
})();
