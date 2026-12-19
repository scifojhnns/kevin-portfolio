#!/usr/bin/env node
// Adds a project card to projects.js. Usage: node scripts/add-project.js
const fs = require("fs");
const path = require("path");
const readline = require("readline");

const file = path.join(__dirname, "..", "projects.js");
const MARK = "// ADD-NEW-PROJECTS-ABOVE";
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((r) => rl.question(q, (a) => r(a.trim())));

(async () => {
  const title = await ask("Title: ");
  const category = (await ask("Category (e.g. Dashboard, Segmentation): ")) || "Other";
  const summary = await ask("One-sentence summary: ");
  const tools = (await ask("Tools (comma separated): ")).split(",").map((s) => s.trim()).filter(Boolean);
  const links = [];
  while (true) {
    const label = await ask("Link label (blank to finish): ");
    if (!label) break;
    const url = await ask("  URL: ");
    links.push({ label, url });
  }
  rl.close();

  let src = fs.readFileSync(file, "utf8");
  if (!src.includes(MARK)) { console.error("Marker not found in projects.js"); process.exit(1); }
  const entry = "  ,\n  " + JSON.stringify({ title, category, summary, tools, links }, null, 2).replace(/\n/g, "\n  ") + "\n  " + MARK;
  src = src.replace(/\s*\/\/ ADD-NEW-PROJECTS-ABOVE/, entry);
  fs.writeFileSync(file, src);
  console.log("Added. Run: bash scripts/03-update.sh \"Add " + title + "\"");
})();
