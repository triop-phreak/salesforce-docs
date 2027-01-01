---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c86ad020459f9cf2064ea1b184b4c9f266f76a1c8bee9efbd9d54947329412a4
title: Enrich Your Loyalty Program with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_loyalty_rewards.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_rewards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48112dd97829d8f40986d85505ed0c70afbf9a2f40e27551f8899247a5487a45
description: Create vouchers, games, and badges to increase member engagement by describing what you want to an AI tool. The tool creates the underlying record — with the discount, expiration, game rewards, or badge validity details you specify — and activates it for you. Configure each one independently, in any order, to keep building out your loyalty program's offerings.
products:
  - Cross Cloud
release: "264"
---
# Enrich Your Loyalty Program with AI Tools

Create vouchers, games, and badges to increase member engagement by describing what you want to an AI tool. The tool creates the underlying record — with the discount, expiration, game rewards, or badge validity details you specify — and activates it for you. Configure each one independently, in any order, to keep building out your loyalty program's offerings.

**Where:** This change applies to Loyalty Management in Enterprise, Performance, Unlimited, and Developer editions. You can create badges only if you have the Loyalty Management - Growth or the Loyalty Management - Advanced license. This capability also requires access to the Headless 360 MCP Server (Beta).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

**Who:** To use this workflow, you need the Loyalty Management permission set.

**How:** Connect your AI tool, such as Agentforce Vibes or Claude Code, to your org with Salesforce CLI and to the Headless 360 MCP Server (Beta). Then, describe the voucher, game, or badge that you want. Review the confirmation that Loyalty Management created and activated the record, and then use it in your program.

#### See Also

- [_Developer Guide:_ Headless 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html)
- [Agentforce Vibes Overview](https://developer.salesforce.com/docs/platform/agentforcevibes/guide)
- [_Salesforce Help:_ Vouchers](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_vouchers_intro.htm&type=5&language=en_US)
- [_Salesforce Help:_ Offer Games to Members](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_games.htm&type=5&language=en_US)
- [_Salesforce Help:_ Member Badges](https://help.salesforce.com/s/articleView?id=xcloud.member_badges.htm&type=5&language=en_US)