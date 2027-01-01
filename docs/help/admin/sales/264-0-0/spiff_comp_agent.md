---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e200bea39aa55f50074f2709f2bc6ea29d7265e6d7561ea7eebe4f4d36b0631
title: Answer Salesforce Spiff Statement Questions with Compensation Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_comp_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_comp_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e3211b4636ad0aa2f112c1f2efa41046cb807404d1d289d59141796975ce310
description: Sales reps ask about their Spiff statements by using the Compensation Agent, and the agent returns only that rep's commission data. A manager sees team members when the role includes the team. Spiff Compensation agent will be available in January 2027.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Answer Salesforce Spiff Statement Questions with Compensation Agent

Sales reps ask about their Spiff statements by using the Compensation Agent, and the agent returns only that rep's commission data. A manager sees team members when the role includes the team. Spiff Compensation agent will be available in January 2027.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

A sales rep asks an agent about a commission statement instead of messaging a Spiff admin or searching the statement alone. The rep asks in Salesforce Lightning, or opens the agent on the statement in Salesforce Spiff. Salesforce Spiff answers reps questions based on the commission statement configured by the admin. All fields that are visible to a rep on a statement are accessible and readable by the Compensation Agent. Spiff is the data source for the agent and the agent performs the reasoning. When an answer includes an amount, the agent includes a link to the commission statement. A rule explanation links to the compensation line item on that statement. Treat the amount as an estimate, and confirm the payout on the finalized statement.

## Scenario

Priya Shah, a sales rep at the sample company Cloud Kicks, wants to know what she earned on the Northstar expansion, whether finance has reviewed her statement, and what she would earn if she closed the next deal. In past pay periods, she messaged Maya Chen, the compensation admin, or signed in to Salesforce Spiff and searched the statement. For most admins, dispute management and commission-related questions take many hours each pay period. Priya waits instead of selling.

**Problem:** Reps need a trustworthy, timely answer about a statement amount, a deal, a payout rule, or whether the statement is reviewed, finalized, or paid. Admins spend the pay period answering rep's questions about their commissions, and the delay adds friction between sales and finance.

**Solution:** Maya enables the Spiff Compensation Agent for Cloud Kicks and connects Spiff to Agentforce. Priya logs in with her own Spiff user credentials. She asks, "How much did I make on the Northstar expansion?" The Compensation Agent returns the dates, amounts, payouts, and rules from the obligations on her statement, plus a link to that statement. On the statement itself, Priya can open the agent, start from a suggested question, and ask the same thing. Priya's single question becomes a conversation with the agent.

**Outcome:** Priya checks the linked line item, trusts the number she can see on the statement, and goes back to selling. If she still needs a person, she opens a ticket and it enters the Spiff tickets queue. Maya reviews the agent traces in Data 360 to review what the agent said, instead of rebuilding the answer by hand.

## Agentic Tips

Use these tips when working with Spiff Compensation Agent.

- Format: When the answer includes an amount, it includes a link to the commission statement. When the answer explains a rule, it links to the compensation line item on that statement. Compare the answer with that line item.
- Recommended prompts: "What is my commission for the current period?" "What are my year-to-date commissions?" "What did I get paid in FY24?" "How did my commissions equal this amount?" "Explain the payout rule on this plan." "How much did I make on this deal?" "Has someone from finance already reviewed this statement?" "Has this statement been finalized?" "Has this commission been paid?" "What is the cadence that I get paid on this statement?" "Has this statement period been approved?" "What would be the commission amount if I closed this deal?"
- Context to provide: Plan name, statement period, and deal name. Name the year when you ask about a past year, such as FY24. The company calendar defines the year boundary. Never paste passwords, tokens, or another person's statement into the prompt.
- Interaction pattern: On the statement, start from a suggested question or type your own. If several deals match the name, select the deal from the list before you accept an amount. Open the statement link and confirm the amount, the period, and the status. Open a ticket from the chat when you still need an admin.

## Design Considerations

Plan for these limits and boundaries.

- Read-only access. Reps ask about statements, deals, approvals, and estimates. Plan edits, dispute resolution, and payout adjustments stay in Salesforce Spiff.
- Own-data access. The rep sees only their own data, statements, and deals. The agent withholds other reps' data and company-wide figures, such as total company attainment, unless that user's access includes them.
- Managers see team members only when the role includes the team.
- Statement confirmation. An amount in the answer is an estimate until the statement is finalized. The answer links to the statement. A rule explanation links to the compensation line item. Confirm the payout there.
- Unknown answers. When the agent can't find a deal, it says so. It doesn't invent a commission amount.
- Deal names. A partial name can match more than one deal. The agent lists the matching deals and their external IDs. The rep selects the deal, and the agent then returns that deal's commission.
- Deal facts. A question about a deal on a statement uses the obligations on that statement: dates, amounts, payouts, and associated rules. A question that looks across many statement traces is slower and can strain the request. Prefer the deal on the statement in front of the rep.
- Statement scope. The agent does not answer calculation-trace questions. The agent can, however, answer payout-rule explanations for one plan and period, and cites the line item on the statement.
- Estimates. "What would be the commission amount if I closed this deal?" uses the plan's what-if payout rules. When those rules aren't configured, the agent says that an estimate isn't available. A company that doesn't keep the opportunity in Salesforce asks about a deal the statement already lists.
- Admin record. Each agent call is written to the system activity log with the user, the company, the tool, the inputs, the response, and the time. Admins query that log.