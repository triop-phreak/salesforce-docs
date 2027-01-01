---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbd032f495c703242d2f2b2cb36e43929deb061bbfdf606984865bd71f00c3dd
title: Set Up Revenue Cloud Pricing in Plain Language with an AI Agent (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_revenue_setup_pricing_with_ai_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_revenue_setup_pricing_with_ai_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25bcca28691fa0e002bfe2ae45066a69500b922b51e5b71a0321efb7394d38fe
description: Price an existing product by describing what you want to an AI agent instead of clicking through price books, selling model options, and price adjustment schedules across separate objects. Working through the Revenue Cloud Pricing API, the agent surfaces a product's current pricing and adds a second way to sell the product, such as by offering a one-time product as a monthly subscription. The agent also authors a volume discount and handles ongoing price and tier changes. To prove that the discount applies, the agent prices the product at several quantities and reads the pricing waterfall for each.
release: "264"
---
# Set Up Revenue Cloud Pricing in Plain Language with an AI Agent (Beta)

Price an existing product by describing what you want to an AI agent instead of clicking through price books, selling model options, and price adjustment schedules across separate objects. Working through the Revenue Cloud Pricing API, the agent surfaces a product's current pricing and adds a second way to sell the product, such as by offering a one-time product as a monthly subscription. The agent also authors a volume discount and handles ongoing price and tier changes. To prove that the discount applies, the agent prices the product at several quantities and reads the pricing waterfall for each.

**Where:** This change applies to Lightning Experience in Revenue Cloud, formerly Revenue Cloud, with the Revenue Cloud Advanced license.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note This is a pilot or beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer's sole discretion.

**How:** Before you start, complete initial setup for Revenue Cloud, turn on Pricing, and add a selling model option to the product that you want to price. Then authenticate Salesforce CLI to your org, connect a supported AI agent as an authenticated admin, and describe your pricing changes in plain language. The agent confirms that your setup is complete, proposes each change for your approval before writing, and verifies the result by reading the pricing waterfall.