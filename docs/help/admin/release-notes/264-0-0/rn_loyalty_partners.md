---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d420cf80f7fb4f018cc9c832c870df1e366a051b622f9ced5175586d16e0ab52
title: Onboard Partners into Your Loyalty Ecosystem with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_loyalty_partners.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_partners.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc23afddcfdb89571659921803b4f05b369c07f1c78d5481bf647fa8ced76774
description: Your marketing managers can bring an external partner into your loyalty program's ecosystem through a guided, conversational workflow. The tool creates the partner account and maps the partner's product catalog and categories. Your managers can also set up prepaid packs and a points conversion ratio, and create joint promotions.
products:
  - Cross Cloud
release: "264"
---
# Onboard Partners into Your Loyalty Ecosystem with AI Tools

Your marketing managers can bring an external partner into your loyalty program's ecosystem through a guided, conversational workflow. The tool creates the partner account and maps the partner's product catalog and categories. Your managers can also set up prepaid packs and a points conversion ratio, and create joint promotions.

**Where:** This change applies to Loyalty Management in Enterprise, Performance, Unlimited, and Developer editions. To manage partners, you need the Loyalty Management - Growth or the Loyalty Management - Advanced license. To manage prepaid packs, you need the Loyalty Management - Advanced license. This capability also requires access to the Headless 360 MCP Server (Beta).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

**Who:** To use this workflow, your marketing managers need the Loyalty Management permission set.

**How:** Connect your AI tool, such as Agentforce Vibes or Claude Code, to your org with Salesforce CLI and to the Headless 360 MCP Server (Beta). Tell your AI tool that you're onboarding a partner, and specify the partnership type — accrual, redemption, or both. Specify partner products and product categories by using a CSV file or by entering them manually. Prompt the tool to create prepaid packs if necessary. Then create joint promotions and specify the partner contribution to each one.

#### See Also

- [_Developer Guide:_ Headless 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html)
- [Agentforce Vibes Overview](https://developer.salesforce.com/docs/platform/agentforcevibes/guide)
- [_Salesforce Help:_ Manage Loyalty Program Partners](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_program_partners.htm&type=5&language=en_US)