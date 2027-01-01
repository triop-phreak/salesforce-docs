---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76202441f6429c92ab4360d5e6aa2854aa228e030ab86771a77e1e050236f75e
title: Context Definition for Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_context.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_context.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d90f2fbf87fd6fd47fec6d26931bab871a2e07983cfe7848fdc009904c7e3424
description: The MediaPlanTransactionContext plays a key role behind-the-scenes in managing actions related to the ad sales lifecycle such as creating quotes for media plans, converting quotes to orders, amending orders, and enabling callouts to external ad servers using Dynamic Revenue Orchestrator. The context definition consists of the required standard object mappings and the context tags that populate information in media plans and orders.
products:
  - Media
release: "264"
---
# Context Definition for Advertising Sales Management

The MediaPlanTransactionContext plays a key role behind-the-scenes in managing actions related to the ad sales lifecycle such as creating quotes for media plans, converting quotes to orders, amending orders, and enabling callouts to external ad servers using Dynamic Revenue Orchestrator. The context definition consists of the required standard object mappings and the context tags that populate information in media plans and orders.

- **[Extend the Context Definitions for Ad Sales Lifecycle](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_context_extend.htm&release=264.0.0&type=5)**  
    The standard MediaPlanTransactionContext context definition consists of nodes and mappings for all objects that are required to execute all the typical tasks in an ad sales lifecycle. To enable media planners and sales reps to perform their everyday tasks related to media plans and orders, extend and activate the standard context definition. Along with the standard MediaPlanTransactionContext context definition, also extend the ProductDiscoveryContext context definition. The ProductDiscoveryContext context definition contains nodes and mappings that are required to display information about products to media planners and sales reps when they add products to media plans.
- **[Ad Sales Lifecycle Context Definition Customizations](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_context_customize.htm&release=264.0.0&type=5)**  
    The context definition that you've created by extending the MediaPlanTransactionContext context definition can be extended based on your business requirements. For example, you can add custom fields in objects such as Ad Quote Line and then map custom fields in the context definition to ensure that media planners and sales reps can add or update values for the custom fields in the media plan.