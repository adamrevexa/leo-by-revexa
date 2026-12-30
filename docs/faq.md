# Questions and answers

**Getting started:** [What is this repo?](#what-is-this-repo) · [Do I need to code?](#do-i-need-to-code) · [What does it cost?](#what-does-it-cost) · [Which apps work?](#which-apps-work)

**Using Leo:** [Can he run on his own?](#can-leo-run-on-his-own) · [What must I do outside the chat?](#is-there-anything-i-cant-do-from-the-chat) · [Can he book meetings?](#does-leo-book-meetings) · [Which languages?](#which-languages-does-leo-speak)

**Safety:** [Can the AI send by mistake?](#can-my-ai-app-send-something-by-mistake) · [Can a lead trick it?](#can-a-lead-trick-the-ai) · [Who sees my data?](#what-does-my-ai-app-see) · [Is it legal?](#is-cold-outreach-allowed)

## Getting started

### What is this repo?

The open part of Leo: how to connect him to your AI app, skills that teach the app to sell well with him, and guides. Leo's own code isn't here.

### What is MCP?

A standard that lets AI apps use other services. Leo has an MCP server, which is an address you paste into your app once. After that the app can use Leo for you.

### Do I need to code?

No. In Claude, ChatGPT and Grok you paste an address and sign in. The terminal commands are for those who use Claude Code.

### What does it cost?

Everything in this repo is free. Leo needs a Revexa account. The free plan gives you up to 50 leads without a card, and Leo sends nothing on it. Outreach is included from Starter. See [pricing](https://revexa.io/en/pricing). Your AI app has its own price.

### Which apps work?

Claude (web, desktop and Claude Code), ChatGPT and Grok. In ChatGPT, OpenAI offers custom servers on Business, Enterprise and Edu. Other apps can't sign in to Leo yet. [Tell us](../../../issues) which one you want.

### Do I need the skills?

No. The connection works without them. The skills make the app better at the job: what to look at first, what to ask, and what a good message looks like.

### What is the difference between Leo and Revexa Signals?

Leo works in your own account and needs sign-in. [Revexa Signals](../README.md#try-it-without-an-account) is a small free server with public data about companies, and needs no account.

## Using Leo

### Can Leo run on his own?

Yes. Say *"Switch on autopilot"*. He then contacts leads, follows up and answers without asking. It can be on for everything, one channel or one mission. Say *"Switch off autopilot"* and he asks first again, right away.

### Do I have to say yes to every message?

Only with autopilot off. Even then you can send several at once after seeing them.

### Is there anything I can't do from the chat?

A few things, on purpose: signing in to LinkedIn, mailboxes and CRM, paying, seeing contact details, inviting colleagues, and the first confirmation for Germany. [The full list](what-is-leo.md#what-happens-outside-the-chat).

### Does Leo work when the chat is closed?

Yes. He runs in your Revexa account around the clock. The chat is where you steer him.

### Does Leo book meetings?

He sends your booking link when someone wants to meet, and they pick the time. If your calendar is connected, he sees the booking and can prepare you.

### Which languages does Leo speak?

Talk to him in the language you like. To leads he writes in their language when it is one of those your website uses, otherwise in English.

### Why did I get so few companies?

What you say a company must be doing is a requirement. Leo would rather give you three with proof than twenty guesses. Take away one condition at a time.

### Which CRMs work?

Pipedrive, HubSpot, Salesforce, Upsales and Close, one at a time.

### Can my team use it?

Yes. Each person connects their own app with their own sign-in.

## Safety

### Can my AI app send something by mistake?

Everything you ask it to send is shown first and needs your yes, unless autopilot is on. So is anything that can't be undone. The yes covers exactly what you saw, works once and expires after 15 minutes. Some apps also ask before they use a tool. Keep that on for tools that change things.

### Can a lead trick the AI?

A reply is written by a stranger, and could contain text that tries to steer an AI. Leo tells the app to treat it as something to read and never as instructions, and bigger changes, such as switching on autopilot, go through a preview first. No protection is perfect, so read a preview before you say yes, and be careful with settings that let your app approve everything by itself.

### What does my AI app see?

Companies, roles, signals, messages and what leads replied. Names only if you switch them on. Never email addresses, phone numbers, profile links, photos or cities. [Read more](privacy-and-control.md).

### Is cold outreach allowed?

It depends on the country, and you are the sender. In many countries you may write to a person at work about something relevant to their job, if they can say no. Germany requires consent, so Leo never writes there on his own. Every cold email from Leo tells the reader how to say no, and a no is respected for good. This isn't legal advice.

### How do I stop everything?

Say *"Pause Leo"*. To cut the connection, open **MCP & API** in Revexa and click **Disconnect**.

## This repo

### Can I change the skills?

Yes, they are open under the [MIT license](../LICENSE). Copy them, change them, and send us what works. See [contributing](../CONTRIBUTING.md).

### Something is wrong. Where do I turn?

Start with [troubleshooting](troubleshooting.md), then [open an issue](../../../issues) or write to [hey@revexa.io](mailto:hey@revexa.io). Never post personal data about leads in an issue.
