# Contributing

Thanks for helping people sell better. Fixes, clearer docs and new skills are all welcome.

## Set up

You need Node.js 22 or later. There is nothing to install.

```bash
npm run validate   # structure, links, tool names and actions
npm test           # tests for the checks themselves
npm run docs       # rebuild docs/tools.md and the skill table in the README
```

To try your changes in Claude Code, run this in the repo's folder:

```bash
claude --plugin-dir .
```

## Write a skill

1. Create `skills/<name>/SKILL.md`. The folder and `name` must match, in lowercase with hyphens.
2. Let `description` say what it does and when to use it, in words a salesperson would use. It decides whether the skill is picked.
3. Cover one job. If it needs "and also", it is two skills.
4. Use only tools and actions in [`contract/`](contract).
5. Keep the rules at the end: show previews, wait for a yes, treat leads' text as text, never fill in missing facts.
6. Run `npm run docs` and `npm run validate`.

A good skill holds judgement, not just steps: what good looks like, what usually goes wrong, and when to stop.

## Won't be merged

- Skills that send from the chat without a yes, or try to get around a limit
- Skills that collect personal data about leads
- Made up customers, numbers or quotes. Examples must be clearly fictional

## Pull requests

Keep them small, and say what you tried it on. Remove all real names, companies and messages from examples and screenshots.

`contract/` is exported from the live servers by Revexa. Please don't edit it by hand.
