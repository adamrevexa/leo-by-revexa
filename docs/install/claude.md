# Install Leo in Claude

## Web and desktop

1. Go to **Customize → Connectors → Add custom connector**.
2. Paste `https://revexa.io/api/mcp/leo`.
3. Claude sends you to Revexa. Sign in, read what the connection may do, and click **Approve**.
4. Ask: *What should I do today?*

Your organization may need an owner to add the connector first.

### Add the skills

The connector works without them. To add one, zip its folder from [`skills/`](../../skills) and upload it under **Skills** in Claude's settings.

## Claude Code

### Plugin (recommended)

```bash
claude plugin marketplace add adamrevexa/leo-by-revexa
claude plugin install leo@revexa
```

Run `/mcp`, choose **leo** and sign in. Skills are named `/leo:<skill>`, for example `/leo:meeting-prep`. Claude also picks them up on its own when your question fits.

### Only the server

```bash
claude mcp add --transport http leo https://revexa.io/api/mcp/leo
```

### Only some skills

Copy the folders you want to `~/.claude/skills/` for yourself, or to `.claude/skills/` in a project for your team.

## Disconnect

In Revexa, open **MCP & API** and click **Disconnect** under **Connected apps**. Access ends right away.
