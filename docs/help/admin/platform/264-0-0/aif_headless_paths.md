---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 149a726bc1663c60033218fd19bb9b50319aa6f1e852eac744b4772a3943aa77
title: Get Connected to AIforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/aif_headless_paths.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.aif_headless_paths.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c710c8d9a85450119b888d7c223d0d507a194d0510cc562549f52af51a9000e7
description: Connect an AI tool such as Claude to Salesforce, or use the AI features built into Salesforce. Both inherit the same Salesforce security, permissions, and data governance.
products:
  - Platform
release: "264"
---
# Get Connected to AIforce

Connect an AI tool such as Claude to Salesforce, or use the AI features built into Salesforce. Both inherit the same Salesforce security, permissions, and data governance.

## Choose Your Path

Choose the path that matches your role: business user or builder.

## Business Users

Use AI features already built into Salesforce to get more done. No setup beyond enabling access.

 
| My situation | My next step |
| --- | --- |
| I want to use Salesforce in Claude. | Start with [Salesforce in Claude](https://help.salesforce.com/s/articleView?id=sales.skills_ref.htm&type=5&language=en_US). |
| I want to use Slackbot. | Start with [AI in Slack](https://docs.slack.dev/ai/)**.** |
| I want to use Agentforce Coworker. | Start with [Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-a-home.html)**.** |
| I want to use an agent. | Start with [Job-Ready Agents](https://help.salesforce.com/s/articleView?id=ai.agent_explore_prebuilt.htm&type=5&language=en_US). |
| I don’t know if I have the right license. | [Contact your Account Executive (AE).](https://help.salesforce.com/s/articleView?id=005239170&type=1&language=en_US) |
| I want to create a page that lists my open leads and opportunities in one view, sorted by status. | Start with [https://help.salesforce.com/s/articleView?id=platform.quick\_pages.htm&type=5&language=en\_US](https://help.salesforce.com/s/articleView?id=platform.quick_pages.htm&type=5&language=en_US). |

## Builders

Headless access connects any AI tool directly to your org, using MCP tools, prebuilt skills, and CLI commands, all with inherited platform governance. Find the connection path that fits what you're building.

 
| My situation | My next step |
| --- | --- |
| I’m an admin who wants to configure my org with the right permissions. | Use [Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm&type=5&language=en_US). |
| I'm an admin who wants to connect data sources or manage user access for Agentforce Coworker. | Use [Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-a-home.html)**.** |
| I'm an admin or business analyst building Flow Builder automations. | Use [AI in Flow Builder (Beta)](https://help.salesforce.com/s/articleView?id=platform.flow_build_let_einstein_help_you_build_flows.htm&type=5&language=en_US). |
| I want a ready-to-use, browser-based experience for building an app or agent. | Use the [Agentforce Vibes IDE](https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-overview.html) (no install required) or [Builder Central (Beta)](https://help.salesforce.com/s/articleView?id=platform.builder_central_get_started.htm&type=5&language=en_US) (Salesforce’s natural-language build tool). |
| I'm an admin or business analyst building custom metadata, apps, and agents for my org. | Use [Builder Central (Beta)](https://help.salesforce.com/s/articleView?id=platform.builder_central_get_started.htm&type=5&language=en_US), Salesforce’s natural-language build tool. |
| I already use an IDE, such as VS Code, and want to build an app or agent. | Use [Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-quickstart.html), Salesforce’s secure AI-powered developer tool. Optionally, add the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html) for more capabilities. |
| I use Claude Code for hands-on automation or development. | Use the [Salesforce Development plugin for Claude Code](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/install-salesforce-development.html). Optionally, add the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html) for more capabilities. |
| I'm in a highly regulated industry, or security/compliance requirements keep me from using external AI tools such as Claude or Codex. | Use [Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-quickstart.html), Salesforce’s secure AI-powered developer tool. |
| I'm a MuleSoft developer who wants a browser-based, pro-code building experience for APIs. | Use [MuleSoft Vibes](https://docs.mulesoft.com/anypoint-code-builder/mulesoft-vibes). |
| I use standalone products (Tableau, MuleSoft, Slack, Heroku, Informatica) but don’t have a Salesforce org. | The **product-specific MCP server** is recommended. See the [MCP Server Reference](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/references-overview.html). |