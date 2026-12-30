# Troubleshooting

| What you see | What to do |
| --- | --- |
| "Authorization required" | The sign-in is missing or has ended. In Claude Code, run `/mcp`, choose **leo** and sign in. Elsewhere, disconnect and connect again |
| The app's address is not approved | Leo only accepts sign-in from apps we know. [Open an issue](../../../issues) and name the app |
| The proposal has expired | Previews last 15 minutes. Ask for a new one |
| A search returns a `job_id` | It is still running. Ask for the result in a minute |
| A search returns nothing | No company had proof of what you asked for. Widen one condition at a time |
| `leo_more_like` answers `company_not_known` | Leo has too few facts about that website. Try another customer, or describe the companies in words |
| No meetings show up | Connect your booking calendar under **Connections** in Revexa |
| Names show as `{first name}` | That is the default. See [privacy and control](privacy-and-control.md) |
| Autopilot is on, but a message still waits | It is to someone in Germany, Leo is unsure about a number or a promise, or its mission is set to ask first |
| Leo is on, but nothing is sent | Ask "What is Leo's status?" A channel may be missing, new and still slow, or the plan is the free one |
| A skill doesn't start | Name it: `/leo:sales-day`. Check that the plugin is on with `/plugin` |

## Is the server up?

```bash
npm run check:live
```

It checks both servers from the outside, without an account.

## Still stuck?

Write to [hey@revexa.io](mailto:hey@revexa.io). Leave out personal data about leads.
