---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8e515a068bce2ffabfcf57b77f6bc96cd40dd1c86d6ad80d17e08b70a413565
title: Revenue Cloud for Communications on Salesforce Platform
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comms_revenue_cloud_for_communications_on_salesforce_platform.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_revenue_cloud_for_communications_on_salesforce_platform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ef2c349fc0bcd63b15816459459dbfa991b5ca03ae9e1776c4892a321b15f9f
description: Define linear relationship between products and product classifications that persist from quote to asset. Create coupon-based promotions with redemption limits, offer term discounts with commitment periods, and organize promotions into stackability groups to protect profitability. Speed up implementation with automated Salesforce Go, and extend functionality with new Connect REST APIs for managing product relationships and tracking coupon redemptions.
products:
  - Cross Cloud
release: "264"
---
# Revenue Cloud for Communications on Salesforce Platform

Define linear relationship between products and product classifications that persist from quote to asset. Create coupon-based promotions with redemption limits, offer term discounts with commitment periods, and organize promotions into stackability groups to protect profitability. Speed up implementation with automated Salesforce Go, and extend functionality with new Connect REST APIs for managing product relationships and tracking coupon redemptions.

- **[Set Up Revenue Cloud for Communications Features Faster with Salesforce Go](https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_set_up_features_faster_salesforce_go.htm&release=264.0.0&type=5)**  
    Accelerate your Revenue Cloud for Communications implementation with fully automated setup through Salesforce Go. Product Discovery settings configure automatically, which removes manual steps from your initial setup. Use the Salesforce Go solution to set up the location-based pricing feature for multi-site configurations, manage product catalogs, pricing procedures, and customizable promotions for quotes and orders.
- **[Define Product Dependencies with Linear Relationships](https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_define_product_dependencies_linear_relationships.htm&release=264.0.0&type=5)**  
    Model real-world dependencies between products and classifications without locking them into a bundle. With the Relies On relationship type, specify that one product (the source) relies on another (the related product). Each product keeps its own price, term, and lifecycle. When a sales rep adds a product with a Relies On rule to a quote or an order, the system links it to an eligible related product, or prompts to choose one if multiple products match. The relationship flows from quote to order to asset and persists through amendments, keeping dependencies accurate across the lifecycle.
- **[Promotions in Revenue Cloud for Communications](https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_promotions_in_revenue_cloud_for_communications.htm&release=264.0.0&type=5)**  
    Drive sales with flexible promotions designed for subscription buyers. Launch coupon campaigns with redemption limits, establish term-based discounts with commitment periods, and define promotion capabilities with advanced stackability rules.
- **[Update Your Context Definition to ConsumerSalesContext](https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_update_your_context_definition_to_consumersalescontext.htm&release=264.0.0&type=5)**  
    Configure Revenue Cloud for Communications with the ConsumerSalesContext context definition extensions. Previously, pricing procedures and rule libraries referenced the extensions of SalesTransactionContext context definition. Update your pricing procedures and rule libraries to use the ConsumerSalesContext context definition extensions.
- **[Consumer Sales in Revenue Cloud for Communications](https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_consumer_sales_in_revenue_cloud_for_communications.htm&release=264.0.0&type=5)**  
    Validate cart configurations and convert them to orders directly from the Communications Service Console, bridging digital self-service with representative-assisted support. Accelerate cart repricing with delta pricing that recalculates only changed line items and their dependencies rather than repricing the entire cart, reducing response times for large carts with complex pricing.
- **[New and Changed Object for Revenue Cloud for Communications](https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_new_and_changed_objects_for_rev_cloud_for_comms.htm&release=264.0.0&type=5)**  
    Do more with the new and changed objects in Revenue Cloud for Communications.
- **[New Connect REST APIs for Revenue Cloud for Communications](https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_new_connect_rest_apis.htm&release=264.0.0&type=5)**  
    Use the new resources available with Revenue Cloud for Communications to address your business requirements.
- **[Multi-Action Asset Changes in Revenue Cloud for Communications](https://help.salesforce.com/s/articleView?id=release-notes.rn_multi_action_asset_changes_communications.htm&release=264.0.0&type=5)**  
    Consolidate multiple service changes, cancel, amend, renew, and add into a single unified order. Using Revenue Management Connect APIs, you can achieve amend and cancel, amend and renew, or other combinations in the same order instead of creating separate orders for each action. A single approval workflow and unified activation streamline complex customer requests and reduce operational complexity.
- **[Offer Term-Based Promotions on Term-Defined Products](https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_offer_term_based_promotions_on_term_defined_products.htm&release=264.0.0&type=5)**  
    Term-based promotions now apply to term-defined products, in addition to evergreen products. Discounts apply across weekly, monthly, and yearly term-based selling models, so you can offer promotions that match how your customers buy. Previously, term-based promotions were supported only for evergreen products.