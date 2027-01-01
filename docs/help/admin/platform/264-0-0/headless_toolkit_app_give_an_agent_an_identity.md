---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4d2eb3d4f946125a568bee64ab0e803628ff722c393ee8f2c2e0d24ac98e1f2
title: Give a Third-Party Agent an Identity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_give_an_agent_an_identity.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_give_an_agent_an_identity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb87aee5634adfe65c423c07127852ec6b41351062d0689cb66b370d451cfd6e
description: When a third-party agent acts for your users, giving it its own identity lets you tell its actions apart from theirs and see who's accountable for it. Use the Headless Toolkit App to register a third-party agent.
products:
  - Salesforce Platform
release: "264"
---
# Give a Third-Party Agent an Identity

When a third-party agent acts for your users, giving it its own identity lets you tell its actions apart from theirs and see who's accountable for it. Use the Headless Toolkit App to register a third-party agent.

Without its own identity, a third-party agent that connects to your org looks exactly like the user it works for. The records it reads, the records it updates, and the tools it calls all show up as that user's actions. You can't tell what the agent did from what the person did, and any attempt to stop a misbehaving agent also restricts the user.

## What Makes Up an Agent’s Identity

In the Headless Toolkit App, an agent's identity is its own registered entry in Salesforce, separate from the users it acts for. When you register an agent, you define who the agent is and who answers for it.

Agent name

A job-based name, such as contract-review-agent, that appears in agent lists and activity logs.

User who manages the agent

This user is accountable for configuring, enabling, and disabling the agent.

Authentication

How the agent proves its identity, either directly with Salesforce or through a third party identity provider.

Users

The permission set that controls which users can work with the agent.

## Agent Actions in Agent Tracing (Beta)

After you register an agent, Salesforce records each of its actions as that agent acting for a specific user. Agent Tracing (Beta) shows which agent did what and for whom, and every agent has a named owner. You can turn off one agent without changing the access of the users it works for. Assign a scope to the agent, so you can limit what the agent can reach.