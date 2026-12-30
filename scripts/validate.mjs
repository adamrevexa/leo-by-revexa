import { existsSync } from "node:fs";
import { join } from "node:path";
import { brokenLinks, checkSkill, checkTools, hasDash, looksSecret } from "./checks.mjs";
import { ROOT, files, json, parseSkill, read, skillNames } from "./lib.mjs";

const errors = [];
const say = (where, list) => list.forEach((e) => errors.push(`${where}: ${e}`));
const tools = new Map(json("contract/leo.json").tools.map((t) => [t.name, t]));

for (const name of skillNames()) {
  const path = `skills/${name}/SKILL.md`;
  say(path, existsSync(join(ROOT, path)) ? checkSkill(name, parseSkill(read(path)), tools) : ["missing"]);
}

const text = files().filter((f) => /\.(md|json|mjs|ya?ml)$/.test(f));
for (const path of text) {
  const body = read(path);
  if (path.endsWith(".json")) try { JSON.parse(body); } catch (e) { say(path, [e.message]); }
  if (looksSecret(body)) say(path, ["looks like it holds a secret"]);
  if (!path.endsWith(".md")) continue;
  say(path, brokenLinks(path, body, (p) => existsSync(join(ROOT, p))).map((l) => `broken link ${l}`));
  if (hasDash(body)) say(path, ["uses a dash as punctuation"]);
  if (!path.startsWith("skills/")) say(path, checkTools(body, tools));
}

const version = json("package.json").version;
for (const path of [".claude-plugin/plugin.json", "registry/leo.server.json", "registry/signals.server.json"]) {
  if (json(path).version !== version) say(path, [`version differs from package.json (${version})`]);
}
const urls = Object.values(json(".mcp.json").mcpServers).map((s) => s.url).sort().join();
if (urls !== [json("contract/leo.json").server, json("contract/revexa-signals.json").server].sort().join()) say(".mcp.json", ["the servers differ from contract/"]);

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`OK: ${skillNames().length} skills, ${tools.size} tools, ${text.length} files`);
