---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac72ab9b0878e7b090fc63970415cfdd0631ed78b5f4c820bbfbee497b0ca7bf
title: Set Up Intelligent Care Management with a Conversational Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_health_icm_set_up_with_an_conversational_asst.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_health_icm_set_up_with_an_conversational_asst.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8efb2106f8b079038406313497e2b3ef3bd9b7f1dc2593c938b612511c7d4acd
description: Set up Intelligent Care Management through a simple conversation with your AI assistant instead of navigating multiple setup pages. Validate prerequisites, assign recommended permissions, enable the Discovery Framework, and configure Care Plans, Goal Assignment, automatic sharing, and Care Gap Detection. Optionally, enable AI-powered assessment features and MCG Care Guidelines. Add assessment, care plan, and care gap components to the Patient Account page to help care coordinators manage patient care. Validation at each stage helps you complete setup more quickly and with fewer configuration errors. If you skip an area, you can return later and resume setup based on your org’s metadata.
products:
  - Cross Cloud
release: "264"
---
# Set Up Intelligent Care Management with a Conversational Assistant

Set up Intelligent Care Management through a simple conversation with your AI assistant instead of navigating multiple setup pages. Validate prerequisites, assign recommended permissions, enable the Discovery Framework, and configure Care Plans, Goal Assignment, automatic sharing, and Care Gap Detection. Optionally, enable AI-powered assessment features and MCG Care Guidelines. Add assessment, care plan, and care gap components to the Patient Account page to help care coordinators manage patient care. Validation at each stage helps you complete setup more quickly and with fewer configuration errors. If you skip an area, you can return later and resume setup based on your org’s metadata.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with the Health Cloud and Agentforce for Health Cloud add-on licenses. You can run the setup skills using an AI coding assistant, such as Agentforce Vibes or Claude Code, that's connected to the Headless 360 MCP Server (Beta).

_Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at_ [_Agreements - Salesforce.com_](https://www.salesforce.com/company/legal/agreements/) _or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the_ [_Product Terms Directory_](https://ptd.salesforce.com/)_. Use of this beta service is at the Customer's sole discretion._

**How:** Use the Headless 360 MCP Server (Beta) to connect your AI coding assistant to your org. Then enter a plain-language prompt, such as “Set up Intelligent Care Management” or “Configure ICM.” The assistant identifies the appropriate skills and walks you through the configuration. For MCG Care Guidelines integration, securely configure the named credentials, API endpoints, decision tables, and integration definitions. To enable Care Gap Detection, define clinical measures that align with your organization’s protocols before care gaps are shown to users.

#### See Also

- [_Salesforce Help:_ Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide)
- [_Salesforce Help:_ Headless 360 MCP Servers (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html)
- [_Salesforce Help:_ Set Up Basics for Agentforce Health](https://help.salesforce.com/s/articleView?id=ind.admin_planning.htm&language=en_US)