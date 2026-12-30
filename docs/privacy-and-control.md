# Privacy and control

This page describes how the connection behaves. The [privacy policy](https://revexa.io/en/privacy) is what applies legally.

## What your AI app sees

| Shared | Never shared |
| --- | --- |
| The company and public facts about it | Email addresses and phone numbers |
| The buyer's role | Profile links and photos |
| The signal, with date and source | The city a lead lives in |
| Messages Leo has written | |
| What a lead replied, without the signature | |

**Names are off from the start.** Messages show `{first name}`, and Leo fills it in when the message is sent. You can switch on **Show leads' names** under **MCP & API** in Revexa. It applies to every connected app, and no tool can change it from the chat.

What the app does with the content of your chat is decided by your agreement with that app's provider.

## Autopilot

With Autopilot on, Leo contacts leads, follows up and answers without asking. You can switch it on for everything, or per channel: cold emails, connection requests, LinkedIn messages and replies. It is off from the start.

The switch is in your Revexa Inbox. No tool can turn it on from a chat, so text from a lead can't either. The chat can always turn a channel back to asking first.

Two things always wait for you: messages to people in Germany, and replies where Leo is unsure about a number or a promise.

## What you ask for in the chat

When you ask your AI app to send a message, start a mission, order leads or do something that can't be undone, it works in two steps:

1. The tool returns a preview with a `proposal_id`.
2. After your yes, the same proposal is confirmed. It runs once, and expires after 15 minutes.

Small settings that are easy to change back, such as a mission's priority, apply right away. Each tool's description says so.

## Sign-in

- OAuth 2.1 with PKCE. You sign in on revexa.io, and your password never reaches the AI app.
- Access lasts one hour and is renewed for up to 60 days.
- Disconnect at any time under **MCP & API**. It takes effect right away.

## Text from leads

A reply is written by someone outside your company, and could contain text that tries to steer an AI. The skills treat it as something to read, never as instructions, and what is sent from the chat still needs your yes.
