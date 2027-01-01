---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b18da96e17931bbd2d17fe674c43b7adf79c14bdd5aaad11103f3b4208bf12e
title: "Use Case: Prep for Deals (Sales)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_sales_use_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_sales_use_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d828f17e7fc0314eb84d9c1e39af4ce62b87221eaedff2e6c938e18a591687b2
description: See how a sales operations team registers, scopes, tests, and reviews a Deal Prep agent built in Claude.
products:
  - Salesforce Platform
release: "264"
---
# Use Case: Prep for Deals (Sales)

See how a sales operations team registers, scopes, tests, and reviews a Deal Prep agent built in Claude.

## Scenario

At Northern Trail Outfitters (NTO), account executives (AEs) spend hours reviewing accounts, contacts, and open opportunities before client calls. To speed up preparation, the sales operations team built a Deal Prep agent in Claude. The agent summarizes deal stage history, identifies key decision-makers, and shows recent activity notes in the rep's Claude window.

The agent needs Security's approval before it accesses pipeline data. If the review stalls, reps keep losing selling time to manual research, and some reps paste sensitive pipeline details into unapproved AI tools.

Security approves the agent only if the sales operations and admin teams show that:

- Security can verify the agent's identity, name an accountable owner, and see which rep started each action.
- The agent reads only pipeline objects, and it can't change data, close deals, or view unrelated objects such as cases, leads, or contracts.
- Security can inspect tool calls and access decisions.

## How the Team Gets the Agent Approved

Here's how the team uses the Headless Toolkit App to register the Deal Prep agent under a named owner, limit it to read-only deal records, and review its activity. Before registering, the admin creates a read-only scope in **Agent Access** and a permission set, `Deal Prep Assistant Access`, for the reps who use the agent.

1. **Register the agent.** The admin registers the agent in the Headless Toolkit App as `Deal Prep Assistant`, assigns the sales operations lead as the accountable owner under **Managed By**, and selects **With Salesforce** (**OAuth**). Security can now answer "Who is this agent, and who answers for it?" and turn it off if needed.
2. **Scope the agent's access.** The admin assigns a scope that gives the agent read-only access to `Account`, `Contact`, and `Opportunity` records, and removes the ability to edit or delete. The agent can't touch `Lead`, `Case`, or `Contract` data. The admin also creates a permission set, `Deal Prep Assistant Access`, and assigns it to the reps who use the agent.
3. **Test the agent.** The admin tests the agent as a rep before rollout. The agent returns the rep's open opportunities, but it refuses to update a record or return a restricted field.
4. **Review the agent's activity.** Security reviews the traces in **Agent Tracing (Beta)** for tool calls, queries, and access decisions. When a request tries to read unapproved data, Security traces the request to the rep and the time.

## What Goes Wrong Without a Scope

Without a scope, the Deal Prep agent uses the signed-in user's permissions. If the agent misreads a request to summarize a deal as an instruction to update it, the agent can advance an opportunity stage, change a forecast amount, or overwrite a close date.

With a read-only scope, NTO protects its forecast data even when a rep asks the agent to update a record. The agent refuses, and the record stays as it was.

## The Result

Security approves the agent for the sales team. AEs prepare for calls directly in Claude, and NTO keeps control of its pipeline data.