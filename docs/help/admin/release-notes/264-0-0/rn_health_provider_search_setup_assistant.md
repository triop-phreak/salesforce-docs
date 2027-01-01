---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0f417da4fa6ea19064610e3e7b8297e26cc53f55fb841c5622fdff6a04f7c8c
title: Build Provider Search with a Conversational Setup Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_health_provider_search_setup_assistant.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_health_provider_search_setup_assistant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2799d4c4179c4dd4323f8ff728fbc2ae199beb1201cf0cf9662764f1ea3b159
description: Set up Provider Search in Health without navigating the full Data Pipelines and search configuration UI by using a conversational setup assistant in your AI coding assistant. The setup flow verifies prerequisites, turns on Data Pipelines and standard data sync, seeds healthcare facility and practitioner records, and configures criteria-based search, guest user access, and an AI-powered Patient and Member Services agent for provider matching.
products:
  - Cross Cloud
release: "264"
---
# Build Provider Search with a Conversational Setup Assistant

Set up Provider Search in Health without navigating the full Data Pipelines and search configuration UI by using a conversational setup assistant in your AI coding assistant. The setup flow verifies prerequisites, turns on Data Pipelines and standard data sync, seeds healthcare facility and practitioner records, and configures criteria-based search, guest user access, and an AI-powered Patient and Member Services agent for provider matching.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with the Health Cloud and Agentforce for Health Cloud add-on licenses. You can run the setup skills using an AI coding assistant, such as Agentforce Vibes or Claude Code, that's connected to the Headless 360 MCP Server (Beta).

_Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at_ [_Agreements - Salesforce.com_](https://www.salesforce.com/company/legal/agreements/) _or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the_ [_Product Terms Directory_](https://ptd.salesforce.com/)_. Use of this beta service is at the Customer's sole discretion._

**How:** Connect your AI coding assistant to your org through the Headless 360 MCP Server (Beta) and Salesforce CLI. Type a plain-language request to set up Health Cloud, followed by Provider Search. For example, “Set up Health Cloud in this org” and "Set up Provider Search in this org". Your assistant selects the necessary skills and guides you through the rest of the setup. Some steps still require manual actions. The assistant flags those steps when they come up.

#### See Also

- [_Salesforce Help:_ Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide)
- [_Salesforce Help:_ Headless 360 MCP Servers (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html)
- [_Salesforce Help:_ Provider Search](https://help.salesforce.com/s/articleView?id=ind.hc_provider_search.htm&language=en_US)