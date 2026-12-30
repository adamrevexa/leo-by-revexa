import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const read = (path) => readFileSync(join(ROOT, path), "utf8");
export const json = (path) => JSON.parse(read(path));

/** The frontmatter of a SKILL.md: plain `key: value` lines, optionally quoted. */
export function parseSkill(text) {
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text);
  if (!match) return null;
  const meta = {};
  for (const line of match[1].split("\n")) {
    const at = line.indexOf(":");
    if (at < 1) return null;
    const value = line.slice(at + 1).trim();
    meta[line.slice(0, at).trim()] = value.startsWith('"') ? JSON.parse(value) : value;
  }
  return { meta, body: match[2] };
}

export const skillNames = () => readdirSync(join(ROOT, "skills")).filter((n) => statSync(join(ROOT, "skills", n)).isDirectory()).sort();

export function files(dir = "", out = []) {
  for (const name of readdirSync(join(ROOT, dir))) {
    if (name === ".git" || name === "node_modules") continue;
    const path = dir ? `${dir}/${name}` : name;
    if (statSync(join(ROOT, path)).isDirectory()) files(path, out);
    else out.push(path);
  }
  return out;
}
