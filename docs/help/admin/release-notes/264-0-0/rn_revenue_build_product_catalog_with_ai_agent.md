---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f52ce17b3a3244bfaca107f30f02ead776040f3e592d6482798a2d009e21415b
title: Build a Revenue Cloud Product Catalog Just by Describing It to an AI Agent (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_revenue_build_product_catalog_with_ai_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_revenue_build_product_catalog_with_ai_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42f47903f2da828cddfad489d387fe015f116e468e019c3a9d720fa850502ded
description: Tell an AI agent what you want in a product catalog, and skip building each catalog record by hand. From a plain-language request, the agent creates a catalog, a category to organize your products, the products themselves, a selling model that sets how you sell each product, and a list price for each product on the standard price book. The agent works in order, reuses selling models and categories, and flags prices that don't match a product's selling model before creating the records. When you ask the agent to check its work, it reads the catalog back from your org and reports which products are ready to sell.
release: "264"
---
# Build a Revenue Cloud Product Catalog Just by Describing It to an AI Agent (Beta)

Tell an AI agent what you want in a product catalog, and skip building each catalog record by hand. From a plain-language request, the agent creates a catalog, a category to organize your products, the products themselves, a selling model that sets how you sell each product, and a list price for each product on the standard price book. The agent works in order, reuses selling models and categories, and flags prices that don't match a product's selling model before creating the records. When you ask the agent to check its work, it reads the catalog back from your org and reports which products are ready to sell.

**Where:** This change applies to Lightning Experience in Revenue Cloud, formerly Revenue Cloud, with the Revenue Cloud Advanced license.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note This is a pilot or beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer's sole discretion.

**How:** Before you start, confirm that your org meets the prerequisites in the Set Up Revenue Cloud with an AI Agent foundation solution kit. Also confirm that you installed Claude and Salesforce CLI, and connected the agent to your org. Then ask the agent to get your products into Revenue Cloud, and approve its proposed catalog, categories, products, and prices as it works.