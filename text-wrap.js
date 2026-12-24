#!/usr/bin/env node
"use strict";

const fs = require("node:fs");

function usage() {
  console.log(`Usage: node text-wrap.js [-w width] [file]

Reflow plain text paragraphs to a target column width (default: 80).`);
}

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  usage();
  process.exit(0);
}

let width = 80;
let file = null;
for (let i = 0; i < args.length; i++) {
  if ((args[i] === "-w" || args[i] === "--width") && args[i + 1]) {
    width = Math.max(10, parseInt(args[++i], 10));
  } else {
    file = args[i];
  }
}

const text = file && file !== "-" ? fs.readFileSync(file, "utf8") : fs.readFileSync(0, "utf8");
const paragraphs = text.split(/\n\s*\n/);
const out = paragraphs.map((p) => {
  const words = p.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return "";
  const lines = [];
  let cur = words[0];
  for (let i = 1; i < words.length; i++) {
    if (cur.length + 1 + words[i].length <= width) cur += " " + words[i];
    else {
      lines.push(cur);
      cur = words[i];
    }
  }
  lines.push(cur);
  return lines.join("\n");
});

console.log(out.join("\n\n"));
