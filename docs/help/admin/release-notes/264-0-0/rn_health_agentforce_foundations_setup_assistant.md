---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0be91ad8e34456e31852a903f461c43cbef1e9528feddefca2513249020abe94
title: Roll Out Agentforce Health Foundations from a Prompt
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_health_agentforce_foundations_setup_assistant.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_health_agentforce_foundations_setup_assistant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65983707fcda1568fb07967216e884e0091c37cfcdc1e285d754f26a391eba61
description: Configure Agentforce Health Basic Setup without clicking through readiness checks, feature toggles, and layout builders by using a conversational setup assistant in your AI coding assistant. The setup flow validates prerequisites, turns on the Agentforce Health Console, Data Protection and Privacy, Translation Workbench, Contacts to Multiple Accounts, and Person Accounts. It then creates Patient and Provider record types and page layouts and adds the Patient Card and Timeline components to your Lightning pages.
products:
  - Cross Cloud
release: "264"
---
# Roll Out Agentforce Health Foundations from a Prompt

Configure Agentforce Health Basic Setup without clicking through readiness checks, feature toggles, and layout builders by using a conversational setup assistant in your AI coding assistant. The setup flow validates prerequisites, turns on the Agentforce Health Console, Data Protection and Privacy, Translation Workbench, Contacts to Multiple Accounts, and Person Accounts. It then creates Patient and Provider record types and page layouts and adds the Patient Card and Timeline components to your Lightning pages.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with the Health Cloud and Agentforce for Health Cloud add-on licenses. You can run the setup skills using an AI coding assistant, such as Agentforce Vibes or Claude Code, that's connected to the Headless 360 MCP Server (Beta).

_Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at_ [_Agreements - Salesforce.com_](https://www.salesforce.com/company/legal/agreements/) _or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the_ [_Product Terms Directory_](https://ptd.salesforce.com/)_. Use of this beta service is at the Customer's sole discretion._

**How:** Connect your AI coding assistant to your org through the Headless 360 MCP Server (Beta) and Salesforce CLI. Type a plain-language request to set up Health Cloud. For example, “Set up Health Cloud in this org”. Your assistant selects the necessary skills and guides you through the rest of the setup. Some steps still require manual actions. The assistant flags those steps when they come up.

#### See Also

- [_Salesforce Help:_ Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide)
- [_Salesforce Help:_ Headless 360 MCP Servers (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html)
- [_Salesforce Help:_ Set Up Basics for Agentforce Health](https://help.salesforce.com/s/articleView?id=ind.admin_planning.htm&language=en_US)