---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5198dea9036250c8c3a1c8b07452f6d5a234196b31486f349c322b20680c0f95
title: Set Up Order Management Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8d879f89313f29a97cf684f2848597c1c013d3da6e9bd47f4ba02869b8717b9
description: Run structured store checks and capture quoted orders, with pricing, discounts, and approvals, for pharmacy and provider visits.
products:
  - Life Sciences
release: "264"
---
# Set Up Order Management Features

Run structured store checks and capture quoted orders, with pricing, discounts, and approvals, for pharmacy and provider visits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important

For editions purchased after November 1, 2026, Order Management for Life Sciences includes Revenue Cloud. For other editions, Order Management for Life Sciences Cloud only includes Orders and Pricing functionality. Use of other Order Management-aligned services, features, and/or functionality (e.g., Billing) can result in increased subscription costs for customers. For specific cost details, please contact your Salesforce account executive.

## What Order Management Does

Use Order Management for Life Sciences Cloud to streamline store check, order capture, and pricing across multiple channels. Your reps initiate visits, complete store checks, then quote and price an order—online on the web, and online or offline on an iPad.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note In Life Sciences Cloud, an order is referred to as a Quoted Order because orders are built on the Quote object.

Order Management combines two capabilities:

- Store Check: Store Check turns a single visit into a structured, repeatable assessment. You define which products and assortments apply to a territory or account, then attach assessment tasks—availability, display, and promotional compliance checks—through an action plan template. This configuration makes sure that each visit reflects the right catalog and tasks for that account. Field reps assess product availability, display, and promotional compliance (if configured) during a store visit. When a rep completes a check, their responses roll up into KPI records, so you can spot compliance gaps and follow up by account or territory.
- Quotes and Pricing: Quotes and Pricing let reps build a quoted order from the products and price book you make available to their territory. A pricing recipe and pricing procedure determine which discounts apply—volume or tiered—and a sales transaction type ties each quote to the right procedure automatically. Field reps capture a quoted order from a price book that you control, apply discounts, allocate manual free goods, capture an electronic signature, and route it for approval. Submitting locks the quote until a manager approves an unlock request or the quote is rejected. A Price Waterfall records every pricing decision—from list price down to final net price—as a line-by-line itemization of discounts and adjustments.

Because both capabilities share Visit and Account foundation, a field rep can complete a store check and create a quoted order from the same visit without switching context.

- **[How Order Management Works](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_how_it_works.htm&release=264.0.0&type=5)**  
    Order Management orchestrates store check assessments, quote pricing and discounts, and approval-based locking—all within a configurable workflow framework. Find out more about how each component works.
- **[Order Management Glossary](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_glossary.htm&release=264.0.0&type=5)**  
    Before you dive into the configurations for Order Management, familiarize yourself with the feature's nomenclature. Learn about the terms used to describe quoting and orders, pricing and catalog setup, and transaction rules and governance, as well as the store check and field assessment terms that support the feature's lifecycle.
- **[Get Your Org Ready for Order Management](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_get_org_ready.htm&release=264.0.0&type=5)**  
    Before you start setting up Order Management for Life Sciences Cloud, make sure you have the required profiles, licenses, and permission sets and your org meets these requirements.
- **[Set Up Store Check](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_setup.htm&release=264.0.0&type=5)**  
    Store Check helps your field reps assess retail conditions, such as product availability, display and promotional compliance, during a store visit. Configure products, assortments, assessment tasks, and other relevant elements, and assign them to individual accounts (stores) based on their specific business needs and opportunities. Together, these building blocks turn a single store check into a structured, repeatable assessment, enabling consistent in-store execution and generating actionable insights.
- **[Set Up Quotes and Pricing](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_setup_basics.htm&release=264.0.0&type=5)**  
    Configure quoting and pricing for Life Sciences Cloud, including pricing recipes, sales transaction types, product catalogs, and quote locking and approval workflows. Complete this setup before your field reps create quoted orders during pharmacy and healthcare provider visits.
- **[Troubleshooting Order Management](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_troubleshooting.htm&release=264.0.0&type=5)**  
    Use this table to resolve common issues with Order Management.