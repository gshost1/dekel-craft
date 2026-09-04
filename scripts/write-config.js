#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

function loadEnv(file) {
  const full = path.join(__dirname, "..", file);
  if (!fs.existsSync(full)) return;
  fs.readFileSync(full, "utf8")
    .split("\n")
    .forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) return;
      const eq = trimmed.indexOf("=");
      if (eq === -1) return;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) process.env[key] = val;
    });
}

loadEnv(".env");
loadEnv(".env.local");

const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const key = process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const out = path.join(__dirname, "..", "js", "config.js");
const body =
  "window.DEKEL_CFG = " +
  JSON.stringify({ supabaseUrl: url, supabaseAnonKey: key }) +
  ";\n";
fs.writeFileSync(out, body);
console.log("wrote js/config.js", url ? "(supabase configured)" : "(empty — local catalog fallback)");
