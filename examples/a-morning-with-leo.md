# A morning with Leo

A worked example with the `sales-day`, `answer-replies` and `meeting-prep` skills. Every company and person here is made up.

**You:** What should I do today?

**Assistant:** Three things wait. You meet Harbor Analytics at 14:00, and Northwind Freight wants a meeting and is waiting for your answer.

1. **Harbor Analytics**. You meet today at 14:00.
2. **Northwind Freight**, Head of Sales. Wants a meeting, wrote this morning.
3. **Fjord Robotics**, VP Sales. Advertised for two salespeople on 28 December ([job ad](https://example.com/jobs/1)).

Shall we start with the briefing for Harbor?

**You:** Later. Northwind first.

**Assistant:** They wrote:

> Sounds interesting. Does it work with our CRM? Could do a call this week.

Leo's answer:

> Hi {first name}! Happy to show you. Does Thursday work?

It skips their question about the CRM, and "Thursday" isn't a time. Which CRM do you support, and when are you free on Thursday?

**You:** HubSpot and Salesforce. 10 or 14.

**Assistant:** Here is a new version:

> Hi {first name}! Yes, it works with HubSpot and Salesforce. I can show you in 20 minutes. Does Thursday at 10:00 or 14:00 suit you?

Save it and send?

**You:** Yes

**Assistant:** Sent. Do you want the briefing for Harbor Analytics now?

## What happened behind the scenes

| Step | Tool | Changes anything? |
| --- | --- | --- |
| The list | `leo_today` | No |
| A better answer | `leo_reply`, action `edit`: preview, then confirm | Saves the text |
| Send | `leo_reply`, action `send`: preview, then confirm | Sends one reply |
| The briefing | `leo_prepare` | No |
