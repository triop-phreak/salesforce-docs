---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4dce19622b52fc600c558880eebc98e8fbf34812aac359895ec03321b499bb5a
title: Consumer Goods Cloud Enhanced Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_consumer_goods_enhanced_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_consumer_goods_enhanced_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 513b947814f676b8233844edd2ad639cd7b578732cff4e1fac1d1b887b596fb2
description: Learn about the objects and relationships within the Consumer Goods Cloud Enhanced Model that supports advanced assortments, promotions, daily reports, and territory management.
products:
  - Consumer Goods
release: "264"
---
# Consumer Goods Cloud Enhanced Model

Learn about the objects and relationships within the Consumer Goods Cloud Enhanced Model that supports advanced assortments, promotions, daily reports, and territory management.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note

If you use the Consumer Goods Cloud Enhanced Platform Data Model, or you aren't sure which data model your org uses, see [Understand Retail Execution Data Models](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_re_models.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Here are the key retail business features supported by the Enhanced Model:

- Advanced activity management
- Survey and store audits
- Creation and management of trip list
- Inventory management
- User Substitution
- Asset management
- Customer segmentation
- Advanced ordering (offline and online)
- Penny perfect pricing
- Sales folders

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note All the features of the Enhanced Model like Visit Execution, Store Audit, Product Survey, Asset Check, Customer Tasks, and Order Taking which cater to sales reps & merchandisers are only supported in the [Consumer Goods Cloud offline mobile app](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_setup_cg_offline_app.htm&release=264.0.0&type=5 "Field reps use Consumer Goods Cloud offline mobile app to record data while executing visits, even when they’re offline. You can customize the app by using Visual Studio based Modeler for Consumer Goods Cloud. Use the Sync Management app to configure how data gets synced with Salesforce."). These features are not supported in the Salesforce Mobile app.

All the functionalities available on desktop are not supported on mobile devices. Visit Execution, Store Audit, Product Survey, and Asset Check features available in the Salesforce platform are not intended for execution in the field. For field use, see[Consumer Goods Cloud offline mobile app](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_setup_cg_offline_app.htm&release=264.0.0&type=5 "Field reps use Consumer Goods Cloud offline mobile app to record data while executing visits, even when they’re offline. You can customize the app by using Visual Studio based Modeler for Consumer Goods Cloud. Use the Sync Management app to configure how data gets synced with Salesforce.").

- **[Key Objects in the Consumer Goods Cloud Enhanced Model](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_cg_cloud_data_model_key_objects.htm&release=264.0.0&type=5)**  
    With the Consumer Goods Cloud Enhanced Model, during offline visits, you can perform advanced actions, such as offline ordering, penny perfect pricing, and ad-hoc visit creation, based on territories. You can also perform multimarket segmentation using harmonized master data and manage customers and products, plan and execute visits, and build processes and hierarchies.