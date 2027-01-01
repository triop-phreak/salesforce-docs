---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a5d4820ffad883f4812d657128ef93a50837a9457f883a302646d380daa55c7
title: Set Up Loyalty Programs with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_loyalty_program_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_program_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7b880fd8f4d7e94629ab4932461093679d5cd030b34a3e4df5d62506cd7381e
description: Describe your loyalty program in plain language to an AI tool, and set it up in one guided, conversational workflow. The tool creates your loyalty program, tier model and related qualifying-point currency, redeemable currency, accrual and redemption activities, and tier benefits and tier assessment rules. After you create the necessary records, the tool activates your program.
products:
  - Cross Cloud
release: "264"
---
# Set Up Loyalty Programs with AI Tools

Describe your loyalty program in plain language to an AI tool, and set it up in one guided, conversational workflow. The tool creates your loyalty program, tier model and related qualifying-point currency, redeemable currency, accrual and redemption activities, and tier benefits and tier assessment rules. After you create the necessary records, the tool activates your program.

**Where:** This change applies to Loyalty Management in Enterprise, Performance, Unlimited, and Developer editions, and requires access to the Headless 360 MCP Server (Beta).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

**Who:** To use this workflow, you need the Loyalty Management permission set.

**How:** Connect your AI tool, such as Agentforce Vibes or Claude Code, to your org with Salesforce CLI and to the Headless 360 MCP Server (Beta). Then, in your conversation with the AI tool, describe the loyalty program. The AI tool asks for the details it needs and creates each record as you confirm it. To create tier benefits, you can also upload a spreadsheet that contains your tier benefits and benefits mapping.

#### See Also

- [_Developer Guide:_ Headless 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html)
- [Agentforce Vibes Overview](https://developer.salesforce.com/docs/platform/agentforcevibes/guide)
- [_Salesforce Help:_ Manage Loyalty Programs](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_manage_programs.htm&type=5&language=en_US)
- [_Salesforce Help:_ Loyalty Program Currencies](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_program_currencies.htm&type=5&language=en_US)
- [_Salesforce Help:_ Manage and View Transaction Journals](https://help.salesforce.com/s/articleView?id=xcloud.manage_and_view_journals.htm&type=5&language=en_US)
- [_Salesforce Help:_ Tier Assessment](https://help.salesforce.com/s/articleView?id=xcloud.tier_assessment.htm&type=5&language=en_US)