---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11e7e7eefd4996a90e7c5e720ec156e442a4748519a5107612607c16f64ad157
title: Understand Third-Party Agents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_third_party_agents.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_third_party_agents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 912c8959a787f6e68f4300728af54cb1f59bb4ef6ea238758efcfc209c394776
description: Learn the difference between first-party, third-party, enterprise, and personal agents, and which ones you can manage in the Headless Toolkit App.
products:
  - Salesforce Platform
release: "264"
---
# Understand Third-Party Agents

Learn the difference between first-party, third-party, enterprise, and personal agents, and which ones you can manage in the Headless Toolkit App.

## First-Party Agents and Third-Party Agents

The difference is who builds the agent.

- **First-party agent:** An agent that Salesforce builds and runs, such as an [Agentforce agent](https://help.salesforce.com/s/articleView?id=ai.copilot_intro.htm&type=5&language=en_US). You can't register first-party agents, but **Agent Tracing (Beta)** also shows Agentforce agent activity.
- **Third-party agent:** An AI agent that you, a partner, or another vendor builds outside Salesforce, such as Claude Cowork, Claude Code, Codex, Meta Muse, and Amazon Quick. It connects to your org through Salesforce Model Context Protocol (MCP) servers or APIs. You can register third-party agents in the Headless Toolkit App, which gives each one an identity, a scope, and agent tracing.

## Personal and Enterprise Agents

There are two kinds of third-party agents:

- **Personal Agent**: An agent that acts for one signed-in user and works within that user’s permissions. It can’t access more than the user can. In the Headless Toolkit App, you register third-party agents as personal agents. Flex Credits cover the work after your org's included Agent Actions are used. See [How Third-Party Agents Are Metered](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_meter_third_party_agents.htm&release=264.0.0&type=5 "An Agent Action is one metered action that a registered third-party agent performs in your org, such as reading a record, updating a record, or running a flow or Apex action. Learn how Salesforce counts the work that registered third-party agents perform as an Agent Action, how included Agent Actions and Flex Credits cover it, and how Flex Credits apply to Agent Tracing (Beta) data.").
- **Enterprise Agent**: An agent that works on behalf of the organization and isn’t aligned to specific users. You can't register enterprise agents in the Headless Toolkit App. Enterprise agents don't use included Agent Actions. They use Flex Credits from their first Agent Action. For details, see [Billing Considerations for AIforce Agent Actions](https://help.salesforce.com/s/articleView?id=platform.aif_billing.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)

Note All purchasing decisions should be based on products and features that are currently available.

## Why This Matters for Governance

Because a registered third-party agent works within the permissions of the user it acts for, it can reach everything that user's permissions cover, unless you narrow it. Without a scope, the agent can reach everything each assigned user's permissions allow. To limit the agent to only the data it needs, such as reading case data, [register the agent in the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_third_party_agents.htm&release=264.0.0&type=5 "Register your first third-party agent and limit what it can access in the Headless Toolkit App.") and define its scope.

## Next Steps

See how teams register third-party agents in the Headless Toolkit App in the [Sales use case](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_sales_use_case.htm&release=264.0.0&type=5 "See how a sales operations team registers, scopes, tests, and reviews a Deal Prep agent built in Claude.") and [Service use case](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_service_use_case.htm&release=264.0.0&type=5 "See how a customer support team registers, scopes, tests, and audits a Case Summary agent that signs in through its enterprise identity provider."). To register your first agent, [prepare your org for the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&release=264.0.0&type=5 "Before you register a third-party agent in the Headless Toolkit App, make sure that your org has Flex Credits and Digital Wallet, and that your admins have permission to register and manage agents.").

- **[Use Case: Prep for Deals (Sales)](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_sales_use_case.htm&release=264.0.0&type=5)**  
    See how a sales operations team registers, scopes, tests, and reviews a Deal Prep agent built in Claude.
- **[Use Case: Summarize Cases (Service)](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_service_use_case.htm&release=264.0.0&type=5)**  
    See how a customer support team registers, scopes, tests, and audits a Case Summary agent that signs in through its enterprise identity provider.