---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37d0c298fbe8355ca6e2bf0cb6f0ec4b4908790043f69bace9915b3f10c17cf5
title: Agentforce for Product Upsell and Cross-sell in Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_agentforce_for_product_upsell_and_cross_sell_in_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_agentforce_for_product_upsell_and_cross_sell_in_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5795be86d817f2643de7557f11e83617320422d9785e5671ba4c5ed0bbdbbc54
description: Use Agentforce to help every technician and service rep to identify and propose upgrades or add-ons for specific assets, or recommend new products during customer interactions. You can access this Asset Service Lifecycle Management (ASLM) feature on both desktop and the Salesforce Field Service (SFS) mobile app.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Agentforce for Product Upsell and Cross-sell in Service

Use Agentforce to help every technician and service rep to identify and propose upgrades or add-ons for specific assets, or recommend new products during customer interactions. You can access this Asset Service Lifecycle Management (ASLM) feature on both desktop and the Salesforce Field Service (SFS) mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, and Manufacturing Cloud, with Agentforce enabled. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;language=en_US&amp;type=5" target="_blank">View edition availability</a>.</td></tr></tbody></table>

The agent navigates users through product discovery, clarifies user intent for accuracy, and identifies the most relevant product options based on customer needs. It then helps generate quotes for selected products and capture quote approval.

By providing data-driven recommendations, the agent aids field technicians and service reps in transforming routine service calls into opportunities for deeper customer engagement. With the help of this agent, on-site personnel—regardless of their sales background—can offer relevant upgrades and add-ons that enhance customer satisfaction and loyalty.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note This solution is intended for non-sales-savvy service professionals, such as field technicians and service reps. It presents a curated, limited set of product recommendations to facilitate upsells or cross-sells during service interactions without overwhelming the user.

Agentforce for Product Upsell and Cross-sell in Service integrates with Salesforce Revenue Cloud’s Product Catalog Management (PCM) APIs for the product discovery.

- Context-aware retrieval - Fetches products based on account, asset-linked attributes, and hierarchy.
- Catalog sync - Retrieves catalogs and categories via specific catalog codes.
- Dynamic filtering - Identify products by using precise catalog and category combinations.

Use Salesforce Go in Setup to discover, configure, and track this feature. Access resources and links for more information and configuration help.

- **[Get Started with Agentforce for Product Upsell and Cross-sell in Service](https://help.salesforce.com/s/articleView?id=xcloud.aslm_get_started_with_agentforce_for_product_upsell_and_cross_sell_in_service.htm&release=264.0.0&type=5)**  
    Empower your field technicians and service reps to recommend upgrades, add-ons, and new products on desktop and mobile with Agentforce for Product Upsell and Cross-sell in Service.
- **[Upsell and Cross-sell Topic](https://help.salesforce.com/s/articleView?id=xcloud.aslm_upsell_and_cross_sell_topic.htm&release=264.0.0&type=5)**  
    Field technicians and service reps can identify and display relevant product upgrade opportunities and add-on options for existing assets (upsell), and new product suggestions (cross-sell) applicable to customers. They can use the Upsell and Cross-sell agent topic to deliver a comprehensive overview of all recommended products in a single, clear communication. Providing all necessary information upfront enables customers to make well-informed decisions, thereby enhancing their trust and overall satisfaction.
- **[Customize Upsell and Cross-sell Topic to Use Revenue Cloud Quoting](https://help.salesforce.com/s/articleView?id=xcloud.aslm_customize_upsell_cross_sell_topic_for_revenue_quote_management.htm&release=264.0.0&type=5)**  
    Customize the standard Upsell and Cross-Sell agent topic if you want to utilize the Revenue Cloud quoting capabilities. This customization gives you greater flexibility to manage complex quotes, supporting multiple line items and precise, per-line-item discounting.