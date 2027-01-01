---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4761dc2618f6f1449086cd1beb40635be152c9c190cb8749eb13fc197d1deed9
title: Limitations for the Headless Toolkit App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be72f306bd103d3e62214dadf0d92cff2db33a8192eff5f191fe9ade805f182c
description: Review the key limitations for the Headless Toolkit App.
products:
  - Salesforce Platform
release: "264"
---
# Limitations for the Headless Toolkit App

Review the key limitations for the Headless Toolkit App.

- **You can't register first-party agents.** First-party agents include Agentforce agents, Agentforce Coworker, Slackbot, and Agentforce Vibes. However, **Agent Tracing (Beta)** also shows Agentforce agent activity.
- **You can register only third-party agents.** The Headless Toolkit App registers third-party agents that act for a licensed user.
- **Existing connections don't migrate.** Salesforce doesn't migrate agents you connect through an external client app (ECA). Register each agent in the Headless Toolkit App. See [Move Existing Agents to the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_migrate_third_party_agents.htm&release=264.0.0&type=5 "When you register a third-party agent, the Headless Toolkit App sets up an external client app (ECA) for you automatically. Choose your starting point based on how your agent connects to Salesforce today.").
- **Scopes apply only to CRUD-supported objects.** Scopes don't restrict access to Tasks, Events, setup objects, or other items they don't cover. For those items, the third-party agent uses each assigned user's full permissions.
- **One scope per agent.** Each agent can have only one scope at a time. To change what an agent can access, edit the agent's scope or assign it a different scope.
- **ChatGPT isn't supported.** You can't connect ChatGPT to Salesforce through the Headless Toolkit App. To connect to ChatGPT, see [Set Up Salesforce in ChatGPT](https://help.salesforce.com/s/articleView?id=platform.chatgpt_setup.htm&language=en_US).
- **You can’t package the Headless Toolkit App.** Configurations must be set locally on each org.
- **OAuth custom scopes aren’t available.** The Headless Toolkit App doesn’t support OAuth custom scopes.
- **Each registered agent has a tool call limit.** A registered agent can make up to 20 tool calls in a 10-second window.
- **Some Salesforce API endpoints don’t accept requests from agents.** Salesforce rejects these requests, whether or not the agent is registered. Non-agentic API calls, such as custom apps and system integrations, aren’t affected. For the list of blocked endpoints, see [Blocked API Endpoints for Third-Party Agents](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_blocked_endpoints.htm&release=264.0.0&type=5 "Learn which Salesforce API endpoints reject requests from registered third-party agents, what the agent receives in response, and which API requests aren't affected.").
- **You can assign only one redirect URL.** Some agent providers, like Grok, use different redirect URLs for different situations.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_tip.png)

Tip Have questions about the Headless Toolkit App, scopes, or agent identity? Connect your AI agent, such as Claude or Codex, to the [Salesforce Docs MCP Server](https://labs.agentforce.com/docs/salesforce-docs-mcp) to get answers from Salesforce documentation.