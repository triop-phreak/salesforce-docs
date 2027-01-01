---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26ccb063779665eaf77fdaf1f495030ead698bca589a730af7c14f8da48a5c3a
title: Build Complex Loyalty Promotions with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_loyalty_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1b1d16cc91aa75dc2ca75739eef21197f0de04208926cf9a0116cb98080f743
description: Configure complex promotions that use the Accrual Events and Engagement Trail templates through a conversational, AI-assisted workflow. Describe your requirements in plain language to an AI tool, and the tool creates the underlying qualifiers and milestones as you confirm each detail. Define limits to control liability, and configure multiple promotions independently of each other.
products:
  - Cross Cloud
release: "264"
---
# Build Complex Loyalty Promotions with AI Tools

Configure complex promotions that use the Accrual Events and Engagement Trail templates through a conversational, AI-assisted workflow. Describe your requirements in plain language to an AI tool, and the tool creates the underlying qualifiers and milestones as you confirm each detail. Define limits to control liability, and configure multiple promotions independently of each other.

**Where:** This change applies to Loyalty Management in Enterprise, Performance, Unlimited, and Developer editions, and requires access to the Headless 360 MCP Server (Beta).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

**Who:** To use this workflow, your marketing managers need the Loyalty Management permission set.

**How:** Connect your AI tool, such as Agentforce Vibes or Claude Code, to your org with Salesforce CLI and to the Headless 360 MCP Server (Beta). Before you start, complete your loyalty foundational setup — including currencies, tiers, vouchers, and badges — and create your product catalogs. Then describe the promotional campaign scenario that you want to build, including its qualifiers and milestones, and confirm the records the tool creates as it builds them. If needed, ask the tool to add limits.

#### See Also

- [_Developer Guide:_ Headless 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html)
- [Agentforce Vibes Overview](https://developer.salesforce.com/docs/platform/agentforcevibes/guide)
- [_Salesforce Help:_ Considerations to Use Quick Promotions Wizard in Loyalty Management](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_gpm_quick_promotion_wizard.htm&language=en_US)