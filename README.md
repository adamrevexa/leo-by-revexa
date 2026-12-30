<div align="center">

<img src="assets/leo.png" alt="Leo" width="96">

# Leo by Revexa

**Your sales day, inside Claude, ChatGPT and Grok.**

Leo finds companies with a dated reason to talk now, writes to the right person, and helps you book the meeting. Run him on autopilot, or say yes to each message first.

[What is Leo?](docs/what-is-leo.md) · [Set up](docs/setup.md) · [Tutorial](docs/tutorial.md) · [Questions and answers](docs/faq.md) · [Skills](#skills) · [Tools](docs/tools.md)

</div>

![Leo answers what to do today, with a meeting, a reply and a new lead](assets/today.png)

> [!NOTE]
> **Rolling out now.** Version 1.0 of this repo follows Leo's next release. Until it is live, connect with Claude. Sign-in from ChatGPT and Grok, autopilot from the chat, and the tools `leo_today`, `leo_prepare` and `leo_more_like` arrive with the release.

## What Leo does

- **Finds buyers.** Companies that fit, with a dated reason to talk now, and the right person there.
- **Writes and follows up.** From your own LinkedIn and mailbox, in the lead's language.
- **Answers replies.** And sends your booking link when someone wants to meet.
- **Prepares you.** A briefing before each meeting, with everything said so far.
- **Runs on autopilot,** or asks you first. You choose, and change your mind, in the chat.

[What Leo is, how he works and everything he can do](docs/what-is-leo.md)

## Ask Leo

> What should I do today?

> Prepare me for the meeting with Acme.

> Find more companies like acme.com.

<table>
<tr>
<td width="50%"><img src="assets/prepare.png" alt="A briefing before a meeting: why now, the conversation and the company"></td>
<td width="50%"><img src="assets/more-like.png" alt="A proposed mission based on two customers, waiting for a yes"></td>
</tr>
</table>

Made up companies in all pictures. More to ask in [examples/prompts.md](examples/prompts.md), and a full conversation in [a morning with Leo](examples/a-morning-with-leo.md).

## Quick start

New to Leo? The [setup guide](docs/setup.md) takes you through every step, and the [tutorial](docs/tutorial.md) from an idea to a meeting.

You need a Revexa account. The [free plan](https://revexa.io/en/pricing) works. There are no API keys: you sign in with your account.

### Claude Code

Servers and skills together:

```bash
claude plugin marketplace add adamrevexa/leo-by-revexa
claude plugin install leo@revexa
```

Start Claude Code, run `/mcp`, choose **leo** and sign in. Then ask, or run a skill directly: `/leo:sales-day`.

### Claude on web and desktop

1. Go to **Customize → Connectors → Add custom connector**.
2. Paste `https://revexa.io/api/mcp/leo`.
3. Sign in with Revexa and approve.

[Full guide for Claude](docs/install/claude.md)

### ChatGPT

1. Open **Plugins**, click the plus and choose **Add custom MCP server**.
2. Paste `https://revexa.io/api/mcp/leo`.
3. Sign in with Revexa, then type `@` in a new chat and choose Leo.

For ChatGPT Business, Enterprise and Edu. [Full guide for ChatGPT](docs/install/chatgpt.md)

### Grok

1. Go to [grok.com/connectors](https://grok.com/connectors) and choose **New Connector → Custom**.
2. Paste `https://revexa.io/api/mcp/leo` and sign in with Revexa.

[Full guide for Grok](docs/install/grok.md)

### Try it without an account

Revexa Signals is a free server with public, company level data:

```bash
claude mcp add --transport http revexa-signals https://revexa.io/api/mcp
```

Then ask: *Which B2B companies raised money this week, and what do they sell?*

## Skills

A skill teaches your AI app how to do one sales job well with Leo: which tool to use, in what order, and what good looks like.

<!-- skills:start -->

### Every day

| Skill | What it does |
| --- | --- |
| [sales-day](skills/sales-day/SKILL.md) | Plan and work through a salesperson's day with Leo by Revexa, closest to a booked meeting first. |
| [answer-replies](skills/answer-replies/SKILL.md) | Go through replies from leads in Leo by Revexa and answer each one well: interest, objections, questions and polite no's. |
| [review-inbox](skills/review-inbox/SKILL.md) | Review the messages waiting to be sent in Leo by Revexa: check the reason, improve the text, then send, rewrite or skip. |

### Meetings

| Skill | What it does |
| --- | --- |
| [meeting-prep](skills/meeting-prep/SKILL.md) | Prepare a one page briefing before a sales meeting or call, from facts Leo by Revexa holds, with dates and sources. |
| [book-the-meeting](skills/book-the-meeting/SKILL.md) | Turn a yes into a booked time with Leo by Revexa. Finds leads who said yes to a meeting but have no time booked, and replies that ask for one, and moves each to a date. |
| [after-the-meeting](skills/after-the-meeting/SKILL.md) | Close the loop after a sales meeting with Leo by Revexa: record whether it took place, save what was learned, and write the follow up. |

### Find companies

| Skill | What it does |
| --- | --- |
| [find-lookalikes](skills/find-lookalikes/SKILL.md) | Find more companies like a company's best customers with Leo by Revexa, from customer websites or won deals in the CRM. |
| [find-buy-ready-companies](skills/find-buy-ready-companies/SKILL.md) | Search for B2B companies that match a description and show a reason to buy now, with dates and sources, using Leo by Revexa. |
| [start-a-mission](skills/start-a-mission/SKILL.md) | Write and start a focused prospecting mission in Leo by Revexa, with sharp conditions, a target and the right outreach. |
| [watch-accounts](skills/watch-accounts/SKILL.md) | Keep an eye on key accounts and market events with Leo by Revexa, so the person hears when a company gives them a reason to call. |
| [market-signals](skills/market-signals/SKILL.md) | Look up public B2B buying signals for free with Revexa Signals: Swedish companies hiring salespeople, startups with open sales roles, and recent funding rounds. |

### Get better

| Skill | What it does |
| --- | --- |
| [run-on-autopilot](skills/run-on-autopilot/SKILL.md) | Decide how much Leo by Revexa should do on his own, switch autopilot on or off for everything, one channel or one mission, and follow what he does. |
| [write-better-messages](skills/write-better-messages/SKILL.md) | Write or improve cold outreach messages in Leo by Revexa so they earn a reply: a real reason, plain words, one easy question. |
| [pipeline-review](skills/pipeline-review/SKILL.md) | Review outreach results in Leo by Revexa and find the one change most likely to bring more meetings. |
| [set-up-leo](skills/set-up-leo/SKILL.md) | Get started with Leo by Revexa: work out who to sell to from a website, connect channels and start the first mission. |

<!-- skills:end -->

## Autopilot

You don't have to say yes to every message. Switch on **autopilot** and Leo contacts leads, follows up and answers on his own. Then the chat is where you follow the results and get ready for meetings.

| | Autopilot on | Autopilot off |
| --- | --- | --- |
| New leads | Leo writes and sends | You see each message first |
| Follow ups and replies | Leo handles them | You see each one first |
| Your part | Take the meetings | Say yes, change or skip |

You can also mix: let Leo send connection requests on his own, and keep the replies for yourself.

Everything happens in the chat:

> Switch on autopilot.

> Autopilot for everything except replies.

> Switch off autopilot.

Leo shows what he will handle before it goes on, and switches off right away. You can also choose per mission. Messages to people in Germany always wait for you. [More about control](docs/privacy-and-control.md)

## How it works

```mermaid
flowchart LR
  You -->|ask| App[Your AI app]
  App -->|skill + tools| Leo[Leo's MCP server]
  Leo --> WS[Your Revexa workspace]
  WS -->|facts with dates and sources| App
  App -->|preview| You
  You -->|yes| Leo
  Leo -->|autopilot: writes, follows up, answers| Leads
```

- **Proof first.** A signal comes with its date, and a link when there is one. When Leo doesn't know, he says so.
- **Autopilot or hands on.** You choose how much Leo does on his own. Bigger things you ask for in the chat are shown first.
- **Private by default.** Your AI app sees companies and roles. Leads' names stay hidden unless you switch them on, and contact details are never shared.

## What's in the repo

```
.claude-plugin/   plugin and marketplace files for Claude Code
.mcp.json         the two MCP servers
skills/           one folder per skill
docs/             what Leo is, setup, tutorial, questions, tools
examples/         prompts and a worked example
contract/         the servers' tool definitions, used by the tests
registry/         entries for the MCP Registry
scripts/, tests/  checks that keep it all in step
```

Leo's own code is not in this repo. This is the open part: how to connect, and how to sell well with it.

## Guides

| | |
| --- | --- |
| [What is Leo?](docs/what-is-leo.md) | How he works, and everything he can do |
| [Set up Leo](docs/setup.md) | From no account to a working Leo |
| [Tutorial](docs/tutorial.md) | From an idea to a meeting, step by step |
| [Questions and answers](docs/faq.md) | Cost, safety, autopilot, languages and more |
| [Prompts to try](examples/prompts.md) | Things to ask, by situation |
| [Tools](docs/tools.md) | Every tool and argument |
| [Privacy and control](docs/privacy-and-control.md) | What your AI app sees, and what needs a yes |
| [Troubleshooting](docs/troubleshooting.md) | When something doesn't work |

## Contributing

Better skills are very welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md). For security issues, see [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) for everything in this repo. The Revexa service has its own [terms](https://revexa.io/en/terms), and the Revexa and Leo names and logos are not covered by the license.
