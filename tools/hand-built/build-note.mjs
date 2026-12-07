// Usage (from the semprep folder): node tools/hand-built/build-note.mjs
// Fills the MCQ section of the ISM last-minute note from the guide's checked MCQ bank and
// writes notes/ism-last-minute.html. Print that file to PDF for notes/ism-last-minute.pdf.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import vm from "node:vm";

const HERE = new URL(".", import.meta.url);
const ROOT = new URL("../../", import.meta.url);
const ctx = { window: { SEMPREP: { guides: {} } } };
vm.runInNewContext(readFileSync(new URL("data/guides/gen-21cse359t.js", ROOT), "utf8"), ctx);
const mcq = ctx.window.SEMPREP.guides["gen-21cse359t"].mcq;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const short = (p) => p.replace(/^PYQ /, "");

// one entry per distinct question + answer; remember every paper that asked it
const seen = new Map();
for (const q of mcq.questions) {
  let key = norm(q.q) + "|" + norm(q.o[q.a]);
  if (/^whichisthebest|disasterrecovery(dr)?site/.test(norm(q.q))) key = "drsite|" + norm(q.o[q.a]);
  const e = seen.get(key) || { ...q, papers: [] };
  e.papers.push(short(mcq.papers[q.p]));
  if (q.low) e.low = 1;
  seen.set(key, e);
}
const items = [...seen.values()];
const html = mcq.units.map((name, i) => {
  const list = items.filter((q) => q.unit === i + 1).sort((a, b) => b.papers.length - a.papers.length);
  return `<h4>Unit ${i + 1}: ${esc(name)}</h4>\n<ol class="mcq">` + list.map((q) =>
    `<li>${q.papers.length > 1 ? "★ " : ""}${esc(q.q)} — <b>${esc(q.o[q.a])}</b>${q.low ? " (check)" : ""}</li>`).join("\n") + "</ol>";
}).join("\n");

const template = readFileSync(new URL("ism-note.template.html", HERE), "utf8");
if (!template.includes("<!--MCQ-->")) throw new Error("template has no <!--MCQ--> marker");
mkdirSync(new URL("notes/", ROOT), { recursive: true });
writeFileSync(new URL("notes/ism-last-minute.html", ROOT), template.replace("<!--MCQ-->", () => html));
console.log(`note written: ${mcq.questions.length} MCQs -> ${items.length} distinct, ${items.filter((q) => q.papers.length > 1).length} repeated, ${items.filter((q) => q.low).length} marked check`);
