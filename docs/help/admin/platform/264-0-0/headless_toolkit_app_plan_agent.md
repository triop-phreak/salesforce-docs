---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15d8601cfb107705ab4b08c579d5fc2dbd7b6cb6aa03f3c4e8fd8d9a902abd2c
title: Plan Your Third-Party Agent for the Headless Toolkit App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_plan_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_plan_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd11a2f63fad711485061e793db7c9533e16d04e44f67c1d82800cc8b509133b
description: Before you register your third-party agent in the Headless Toolkit App, decide your agent's job, owner, and access.
products:
  - Salesforce Platform
release: "264"
---
# Plan Your Third-Party Agent for the Headless Toolkit App

Before you register your third-party agent in the Headless Toolkit App, decide your agent's job, owner, and access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter Suite</strong>, <strong>Pro Suite</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Core</strong>, <strong>Advanced</strong>, and <strong>Max</strong> Editions. Also available with an upgrade in <strong>Professional</strong> and <strong>Performance</strong> Editions.</td></tr></tbody></table>

Before you begin, [prepare your org for the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&release=264.0.0&type=5 "Before you register a third-party agent in the Headless Toolkit App, make sure that your org has Flex Credits and Digital Wallet, and that your admins have permission to register and manage agents.").

  
| Decision | What It Means | Recommendation |
| --- | --- | --- |
| **Job** | What the agent does for your team. You don't enter this in the app. Use it to guide the other answers. | Describe the job in one sentence, such as `Summarizes open cases for service reps`. |
| **Name** | The name of your agent that appears in **Agent Identity**, and in lists and logs in **Agent Tracing (Beta)**. | Name the agent for its job, such as `Deal Prep Assistant` or `Case Summary Assistant`. |
| **Owner** | The user who's accountable for configuring, turning on, and turning off the agent. | Choose a user who keeps the role long term, such as the team lead who owns the agent's job. Always assign an owner. |
| **Where It Runs** | Where the agent's software runs: on a backend server that can handle secrets, or on each user's local machine. | Use a provider's server whenever possible, because it can handle the client secret. |
| **Sign-In Method** | How users sign in to connect the agent to Salesforce. **With Salesforce** is the default sign-in flow. **With third-party identity provider** means your identity provider, such as Okta, manages the agent's access. | Use **With Salesforce** for the quickest first agent. Use **With third-party identity provider** if your company manages access through an identity provider. The **With third-party identity provider** option appears only after you connect your third-party provider. |
| **Permission Set** | Controls who can use the agent. The scope controls what the agent can reach. | Use a permission set named for the agent or task, not a job title. Create it first, so it appears in the list. |
| **Scope** | A limit on what the agent can access and do. An agent with no scope uses each assigned user's full access. | Use the narrowest scope that covers the agent's job. Create a scope in **Agent Access** before you register. |