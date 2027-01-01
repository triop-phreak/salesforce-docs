---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c54d07bc5f84816a175c32f80524c942ede5637d267493e4b4c71034673c0fa8
title: Answer Salesforce Spiff Statement Questions with Compensation Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_spiff_compensation_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_spiff_compensation_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 492e1d0fd847278ed064c03f2b4f2c170079c5e88a2ee6195bae06a177575391
description: Reps get answers about their commissions without waiting on a Spiff admin. Each answer from the Spiff Compensation Agent links to the statement so reps can check the amount for themselves, and reps see only their own data. Admins spend less of each pay period answering the same questions and tracing payouts by hand, and reps get back to selling sooner.
products:
  - Cross Cloud
release: "264"
---
# Answer Salesforce Spiff Statement Questions with Compensation Agent

Reps get answers about their commissions without waiting on a Spiff admin. Each answer from the Spiff Compensation Agent links to the statement so reps can check the amount for themselves, and reps see only their own data. Admins spend less of each pay period answering the same questions and tracing payouts by hand, and reps get back to selling sooner.

**Where:** This change applies to Salesforce Spiff and to Sales Cloud orgs that use the Spiff Compensation Agent.

**Why:** With the agent, reps can:

- Check their commission for the current period, year to date, or a past year, and see the payout rule behind an amount.
- Ask how much they made on a specific deal, or what a deal would earn if they closed it, when the plan includes what-if payout rules.
- Find out whether finance has reviewed a statement and whether it's finalized or paid.
- Open a ticket from the chat when they still need an admin. The ticket goes to the tickets queue in Salesforce Spiff.

**When:** Spiff Compensation Agent will be available in January, 2027.

Spiff Compensation Agent answers include links to the commission statement, and payout rule explanations that link to the compensation line item. Amounts are estimates until the statement is finalized, so reps confirm the payout on the statement. The agent is read-only. Managers see team members only when their role includes the team. Admins review each request in the system activity log.

**How:** Salesforce Foundations is required for the Spiff Compensation Agent. You can use Salesforce Foundations at no additional cost, and you agree to pay for the AI tokens that you use in Spiff. In a Sales Cloud org, from **Setup**, open the Spiff page in Salesforce Go. Expand **Complete the Prerequisites**, confirm that the settings apply only if you have Spiff licenses, and verify that **Enable Einstein Generative AI** and **Enable the Agentforce Platform** are turned on. Under **Turn on Spiff**, click **Turn on**. From **Assign Spiff Agent Access**, assign the Spiff Agent Access permission set to the users who see and use the agent. Each of those users needs a Spiff Compensation Agent license.

In Salesforce Spiff, in **Enable Spiff AI**, select a Salesforce org to connect to. Spiff recommends the org that imports users into Spiff. Click **Establish Trust**, select **Compensation Agent**, and click **Finish Setup**.

#### See Also

- [_Salesforce Help:_ Artificial Intelligence in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_ai.htm&language=en_US)