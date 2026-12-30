---
name: market-signals
description: "Look up public B2B buying signals for free with Revexa Signals: Swedish companies hiring salespeople, startups with open sales roles, and recent funding rounds. Use for market research, a quick prospect list or finding who just raised money. No account needed."
license: MIT
---

# Market signals

Public, company level signals. Free, no account, and separate from the customer's own Leo.

## Tools

These come from the `revexa-signals` server at `https://revexa.io/api/mcp`.

| Question | Tool |
| --- | --- |
| Which Swedish companies are hiring B2B salespeople? | `find_companies_hiring_salespeople_sweden`, with an optional `county` |
| Which startups are hiring salespeople? | `find_startups_hiring_sales`, with `region` and `role` |
| Who raised money lately? | `recent_b2b_funding_rounds`, with `region`, `round`, `country` and `weeks` |
| What is Leo? | `about_leo` |

## Steps

1. Pick the tool and the filters. If the question falls outside what the tools cover, say so instead of stretching the answer.
2. Say how many matched in total and how many are shown.
3. Rank them for what the person sells, and give the reason for each.
4. Keep the date and the source link with every company.

## Limits

- Only job ads from Sweden have a county filter. For startups in one country, use `region` and read each role's location.
- A funding round is as reported by the linked article. Check it before quoting it.
- There are no people or contact details here.
