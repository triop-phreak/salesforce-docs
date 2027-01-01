---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a245d5973c5a7f017e0f099c0f46847061ea05894345182d6e2ac6bd2d99f71
title: How AIforce, the Headless Toolkit, and the Headless Toolkit App Work Together
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_aiforce_work_together.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_aiforce_work_together.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2927bc7d3c22cad865e5b7743f5d32cb723cb7754b3dbd71a364183f3b1070b1
description: As your team uses more AI agents, learn how AIforce, the Headless Toolkit, and the Headless Toolkit App work together to connect those agents to Salesforce and keep them governed.
products:
  - Salesforce Platform
release: "264"
---
# How AIforce, the Headless Toolkit, and the Headless Toolkit App Work Together

As your team uses more AI agents, learn how AIforce, the Headless Toolkit, and the Headless Toolkit App work together to connect those agents to Salesforce and keep them governed.

   
|   | What It Is | Who Uses It | What You Do with It |
| --- | --- | --- | --- |
| **AIforce** | An interface layer that makes Salesforce available wherever people and agents work. It carries the data, workflows, business logic, semantics, permissions, security, and governance that already run your business into any AI interface. | Everyone | Work with Salesforce from the AI tools you already use, such as Claude or Codex, or from agents your team builds. |
| **Headless Toolkit** | A set of capabilities for interacting with the Salesforce Platform effectively and securely. They include Salesforce MCP servers, APIs, CLIs, plugins, and skills. They power AIforce and the Headless Toolkit App, and they focus on headless functionality. The Headless Toolkit App manages agents. | Everyone | Connect agents to Salesforce, whether they're custom agents or third-party agents such as Claude. |
| **Headless Toolkit App** | The app where you register third-party agents, give each one an identity, limit what it can access, and review its activity in one place. | Admins and agent owners | Manage the third-party agents that connect to your org. |

## How They Work Together

Here's an example of how the pieces connect.

1. **Your users want to work with Salesforce from another AI tool.** For example, a sales rep wants to use Claude with the [Salesforce in Claude plugin](https://help.salesforce.com/s/articleView?id=platform.what_is_salesforce_in_claude.htm&type=5&language=en_US) to review their pipeline and prepare for calls. Their AI agent, a third-party agent, acts for them and works within their permissions.
2. **You register the agent in the Headless Toolkit App.** Registration tells Salesforce which agent connects to your org, so the agent gets the tools it needs to work there and stays within the access you set. Registration gives the agent an identity and an owner. You also assign a scope that limits what it can access.
3. **Registration gives the agent Headless Toolkit capabilities.** A registered third-party agent can use Salesforce MCP servers to connect to your org, plus Metadata Grounding, UI Semantics, and the Headless Experience Layer (HXL). See [Why Register Your Third-Party Agent](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_why_register_agents.htm&release=264.0.0&type=5 "Registering a third-party agent in the Headless Toolkit App gives you Agentic Security to identify, scope, and monitor third-party agents. Registration also unlocks Salesforce tools, such as Salesforce Hosted MCP Servers and Metadata Grounding, that agents need to work in your org. Learn how registering in the Headless Toolkit App differs from connecting an agent only through an external client app (ECA).").
4. **The agent works with Salesforce.** To get the pipeline data, the agent calls Salesforce through Headless Toolkit functionality. The rep stays in the AI tool.
5. **You review what the agent did in the Headless Toolkit App.** You see traces of the agent's requests, so you can confirm it stays within its scope.

Your team uses agents to get work done. AIforce is the interface layer that connects those agents to Salesforce wherever they run. The Headless Toolkit is the set of capabilities the agents use, and the Headless Toolkit App is how you govern third-party agents in one place.

## Where to Start

 
| If You Want To | Start Here |
| --- | --- |
| Understand the difference between first-party and third-party agents | [Understand Third-Party Agents](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_third_party_agents.htm&release=264.0.0&type=5 "Learn the difference between first-party, third-party, enterprise, and personal agents, and which ones you can manage in the Headless Toolkit App.") |
| Connect an agent or integration to Salesforce | [Connect to AIforce and Headless Toolkit](https://help.salesforce.com/s/articleView?id=platform.aif_headless_paths.htm&type=5&language=en_US) |
| Register a third-party agent in the Headless Toolkit App | [Prepare Your Org for the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&release=264.0.0&type=5 "Before you register a third-party agent in the Headless Toolkit App, make sure that your org has Flex Credits and Digital Wallet, and that your admins have permission to register and manage agents.") |
| Move third-party agents you've already connected | [Move Existing Agents to the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_migrate_third_party_agents.htm&release=264.0.0&type=5 "When you register a third-party agent, the Headless Toolkit App sets up an external client app (ECA) for you automatically. Choose your starting point based on how your agent connects to Salesforce today.") |