---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74c132a86e7a5783df30863055953f8390114b88b4bf9c5288d77ce6b5940245
title: Configure Agency Billing Faster with an AI Coding Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_brokerage_agency_billing_ai_coding_assistant.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_brokerage_agency_billing_ai_coding_assistant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bdbbf819db4a4c21ecafc8b08bfd05eb7143c9bcdc8ebb60480761c27f551be
description: Describe the agency billing outcome you want in plain language, and let a coding agent guide you through the configuration. Choose how much you want to review before changes apply, from approving each step individually to running the full setup with minimal intervention. The agent configures legal entities, billing treatments, tax and payment rules, accounting, permissions, and license checks for you, so you don't have to work screen by screen through Setup and the guided wizard. When setup is complete, the agent creates a policy so you can verify the configuration.
products:
  - Cross Cloud
release: "264"
---
# Configure Agency Billing Faster with an AI Coding Assistant

Describe the agency billing outcome you want in plain language, and let a coding agent guide you through the configuration. Choose how much you want to review before changes apply, from approving each step individually to running the full setup with minimal intervention. The agent configures legal entities, billing treatments, tax and payment rules, accounting, permissions, and license checks for you, so you don't have to work screen by screen through Setup and the guided wizard. When setup is complete, the agent creates a policy so you can verify the configuration.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions where Financial Services Cloud and Insurance Brokerage are enabled, and requires access to the Headless 360 MCP Server (Beta).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

**How:** Use an AI coding assistant, such as Agentforce Vibes or Claude Code, that's connected to your org through the Headless 360 MCP Server (Beta) and Salesforce CLI, and describe the agency billing outcome that you want. For Salesforce Hosted MCP Server usage, see [sfdc.co/usage\_headless](http://sfdc.co/usage_headless). Choose how much you want to review before changes apply, from approving each step individually to applying the full setup with fewer pauses. Review the generated billing configuration, make any adjustments, and apply it to your org. When setup is complete, the workflow creates a policy so you can verify the configuration.

#### See Also

- [Developer Guide: _Headless 360 MCP Server_](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html)