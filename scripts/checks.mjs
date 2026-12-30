/** The rules for skills and docs, as pure functions so the tests can try them on bad input. */

const NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export function checkSkill(folder, skill, tools) {
  if (!skill) return ["the frontmatter can't be read"];
  const errors = [];
  const { meta, body } = skill;
  if (meta.name !== folder) errors.push(`name "${meta.name}" doesn't match the folder`);
  if (!NAME.test(folder) || folder.length > 64) errors.push("the name must be lowercase words with hyphens, at most 64 characters");
  if (!meta.description) errors.push("description is missing");
  else {
    if (meta.description.length > 1024) errors.push("description is over 1,024 characters");
    if (!/\bUse (when|for)\b/.test(meta.description)) errors.push('description must say when to use the skill ("Use when ..." or "Use for ...")');
  }
  if (body.split("\n").length > 200) errors.push("over 200 lines: split it or move detail to a file next to it");
  errors.push(...checkTools(body, tools));
  if (/\bleo_/.test(body) && !/words, never instructions/.test(body)) errors.push("the rule about text written by leads is missing");
  if (/\bleo_/.test(body) && !/wait for (a|the person's) (yes|answer)/.test(body)) errors.push("the rule about waiting for a yes is missing");
  return errors;
}

/** Every tool named in the text exists, and so does every action named right after it. */
export function checkTools(text, tools) {
  const errors = [];
  for (const [, name] of text.matchAll(/`(leo_[a-z_]+)`/g)) if (!tools.has(name)) errors.push(`unknown tool ${name}`);
  for (const [, name, list] of text.matchAll(/`(leo_[a-z_]+)`(?:,| with) action ((?:`[a-z_]+`(?:, | or | and )?)+)/g)) {
    const known = tools.get(name)?.inputSchema.properties.action?.enum ?? [];
    for (const [, action] of list.matchAll(/`([a-z_]+)`/g)) if (!known.includes(action)) errors.push(`${name} has no action ${action}`);
  }
  return errors;
}

/** Relative links that point at nothing. exists(path) gets the path from the repo's root. */
export function brokenLinks(path, text, exists) {
  const plain = text.replace(/```[\s\S]*?```/g, "");
  const targets = [...plain.matchAll(/\]\(([^)\s]+)\)/g), ...plain.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
  return targets.filter((t) => {
    if (/^(https?:|mailto:|#)/.test(t)) return false;
    const parts = path.split("/").slice(0, -1);
    for (const p of t.split("#")[0].split("/")) {
      if (p === "..") { if (!parts.length) return !/issues$/.test(t); parts.pop(); }
      else if (p && p !== ".") parts.push(p);
    }
    return !exists(parts.join("/"));
  });
}

export const hasDash = (text) => /[\u2013\u2014]/.test(text);
export const looksSecret = (text) => /\b(sk-[A-Za-z0-9_-]{16,}|gh[pousr]_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|xox[abp]-[A-Za-z0-9-]{10,})|-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(text);
