---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e9d67d28d7ddb5f24caf9c6139dc1ec3a6d03a7303f8924f2c90db5bd35430c
title: Recommended Org Setup for Advertising Sale Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_Recommended_Org_Setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_Recommended_Org_Setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8236f79b65b6134e67c1e36150f3762d7a3e86a00c5b36e27f07403988186d7c
description: Salesforce recommends that you set up these recommendations for implementations in your Media Cloud org, for optimum performance of Advertising Sales Management.
products:
  - Media
release: "264"
---
# Recommended Org Setup for Advertising Sale Management

Salesforce recommends that you set up these recommendations for implementations in your Media Cloud org, for optimum performance of Advertising Sales Management.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

This table lists the recommended implementation settings and describes how each implementation impacts the performance of Advertising Sales Management in your org.

  
| Implementation | Description | Performance Impact |
| --- | --- | --- |
| DeltaPrice: True | If set to true, pricing is run only on new items added to the cart. If set to false, pricing is run on all items in the cart. | Improved performance when there are many items in the cart. |
| DeltaValidate: True | If set to true, the configuration rules are run for only changed items in the CPQ cart, instead of all items. | Improved performance when there are more than 50 items in the cart. |
| UOW Mode: True | If set to true, the Unit of Work performance enhancements are enabled, and DML and SOQL statements are saved when making cart-based API calls. In Spring ‘21 and later, this implementation is set to True by default. | Improved performance of CPQ APIs. |
| V2 JSON/V2 AttributeModel: Enabled (Feature) | This service implementation enables users to apply multiple types of actions to the attributes JSON string. | Reduced database usage when enabled. |
| CME Custom Indexes: Applied | All Communications, Media, and Energy and Utilities customers are required to install custom indexes in their org during reinstall. If you’re enabling Industries CPQ, add [these recommended indexes](https://help.salesforce.com/s/articleView?id=ind.comms_required_indexes_for_vlocity_cpq_implementations.htm&language=en_US) to support the related CPQ objects. | Improved CPQ performance. |
| CachedQueryMode: True | If set to true, it uses the output from queries in the CacheQueryStore. If set to false, it uses the output from queries directly from the database. | Cart API queries get responses from the database, resulting in improved performance. |
| Enable Standard Cart APIs | Salesforce recommends that you enable Standard Cart APIs. | Improved performance for Cart APIs. |
| Data Storage - Perform maintenance on OmniScript and Integration Procedure versions | Salesforce recommends that you restrict the number of versions of Omniscripts and Integration Procedures to 3. An excessive number of versions uses up data storage capacity that could otherwise be used for other objects. | Reducing the number of versions of Omniscripts and Integration Procedures frees up storage space, and improves performance. |

**See Also:**

- [Pricing and Validating Changed Items Only](https://help.salesforce.com/s/articleView?id=ind.comms_pricing_and_validating_changed_items_only.htm&language=en_US)
- [Required Indexes for Industries CPQ Implementations](https://help.salesforce.com/s/articleView?id=ind.comms_required_indexes_for_vlocity_cpq_implementations.htm&language=en_US)
- [CPQ Configuration Settings Reference](https://help.salesforce.com/s/articleView?id=ind.comms_t_cpq_configuration_settings_reference_148927.htm&language=en_US)