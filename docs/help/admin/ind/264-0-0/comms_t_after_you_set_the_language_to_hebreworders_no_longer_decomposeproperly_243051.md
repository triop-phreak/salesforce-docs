---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b4c5e18e6ebbaf1af2c9ac8d45300aa7c5d574a762d170810069bd0e4bcc615
title: After You Set the Language to Hebrew, Orders No Longer Decompose Properly
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_after_you_set_the_language_to_hebreworders_no_longer_decomposeproperly_243051.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_after_you_set_the_language_to_hebreworders_no_longer_decomposeproperly_243051.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc241e8afe2b0b0669197be5d0bc136bffca5c375638bed5c85d2c8f5099f900
description: If you have changed the language to Hebrew, submitted an order, and clicked View Decompose, the product might not decompose, remaining in Draft status instead of In Progress. You can resolve this issue by changing a few settings.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# After You Set the Language to Hebrew, Orders No Longer Decompose Properly

If you have changed the language to Hebrew, submitted an order, and clicked View Decompose, the product might not decompose, remaining in Draft status instead of In Progress. You can resolve this issue by changing a few settings.

1. Click Setup.
2. In the **Quick Find / Search** field, type Translation Workbench.
3. From the search results under Translation Workbench, click Translate. The Translation Workbench appears.
    
    ![The Translation Workbench](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_translation_workbench.png)
4. Select the following:
    
    - **Language**: Hebrew
    - **Setup Component**: Picklist Value
    - **Object**: Order
5. Expand Fulfillment Status and clear translations or labels next to the status values.
    
    The order decomposes successfully.