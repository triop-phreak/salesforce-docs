---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdc375193a1676ea112e4ec385bd2fa8bede857169b35749b50ec7c14e7eeb1a
title: Manage Third-Party Agents with the Headless Toolkit App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e516210b313096318f03ad1395e7d0e5e2ebe6043b22a20777b68037294a82f
description: Give each third-party agent its own identity, limit what it can access, and review its activity, all in the Headless Toolkit App.
products:
  - Salesforce Platform
release: "264"
---
# Manage Third-Party Agents with the Headless Toolkit App

Give each third-party agent its own identity, limit what it can access, and review its activity, all in the Headless Toolkit App.

A third-party agent is an AI agent built outside Salesforce, such as Claude or Codex, that connects to your Salesforce org and works within a user's permissions.

Agents give better answers when they can reach more of your data and systems. Broader access also raises the need to keep that data secure. With the Headless Toolkit App, you help reduce unauthorized access, limit the impact of unexpected behavior, and review what your agents do. Each registered third-party agent gets an identity, a scope, and activity tracing, and you manage them all from one app.

## Key Capabilities

- **See all your registered agents in one place:** View every registered third-party agent in a central view, so you know which agents connect to your org.
- **Assign a verifiable identity:** Give each registered third-party agent its own identity, so you can tell which agent performed each action.
- **Enforce least-privilege access:** Limit what each agent can reach through scopes so it accesses only the data and actions you assign, such as read-only case data.
- **Review agent activity:** See the tool calls your agents make and when a scope stopped an action, so you can review what each agent did.

## Before and After: Third-Party Agent Management

  
| Job | Before the App | After the App |
| --- | --- | --- |
| **See Your Registered Third-Party Agents in One Place** | Agent connections are spread across your org's external client apps, with no single list of the agents that connect. | You see every agent registered in the Headless Toolkit App in one central view. |
| **Know Which Agent Did What** | Agents lack distinct identities. You can't isolate which agent took an action or identify an accountable user. | You assign each agent a unique name and an owner, so you can trace every action to an agent. |
| **Limit What an Agent Can Reach** | Agents inherit broad user permissions and access data and actions they don't need. | Scopes restrict an agent to specific objects and actions. For example, a scope can limit an agent to reading cases, even if the user accessing it can edit cases. |
| **Review What an Agent Did** | You have no dedicated record of agent actions. | You review the tool calls your agents make and verify they stay within their scope. For example, you can see when a scope stopped a delete outside the agent's scope. |
| **Contain Mistakes and Misuse** | Agents can overwrite records, expose unapproved data, and increase security risk. | A scope limits what an agent can change or access, so a mistake or misuse stays contained. |

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_tip.png)

Tip Have questions about the Headless Toolkit App, scopes, or agent identity? Connect your AI agent, such as Claude or Codex, to the [Salesforce Docs MCP Server](https://labs.agentforce.com/docs/salesforce-docs-mcp) to get answers from Salesforce documentation.