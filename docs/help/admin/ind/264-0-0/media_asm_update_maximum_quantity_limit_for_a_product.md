---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70b1f79e3f978b70165173728f187c9aca4b347e36459cb979131242b6648506
title: Update Maximum Quantity Limit for a Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_update_maximum_quantity_limit_for_a_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_update_maximum_quantity_limit_for_a_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1bdfd12aa2b4884ddfe23fbf3edea7437f44f69b9339de27b03c4e0238690f3
description: In a line item, when the quantity exceeds the maximum quantity limit defined in the product, the effective requested units and effective quantity aren’t correctly updated. You must set a value higher than quantity for the maximum quantity in Vlocity Product Designer so the pricing model works as expected.
products:
  - Media
release: "264"
---
# Update Maximum Quantity Limit for a Product

In a line item, when the quantity exceeds the maximum quantity limit defined in the product, the effective requested units and effective quantity aren’t correctly updated. You must set a value higher than quantity for the maximum quantity in Vlocity Product Designer so the pricing model works as expected.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features: | MediaCloudPlus Runtime |

If Interface Implementation with CpqPricingVariableCalcHook key and AdSalesCpqPricingVariableCalcHook implementation is defined in the org, then eliminateQuantityRoundOff can be set to true. When the eliminateQuantityRoundOff is true, the value of requested units isn’t rounded off and the quantity is the same as the requested units. As a result, the maximum quantity value is reached more quickly than when eliminateQuantityRoundOff is false. As a result, ‌pricing calculations become more precise.

1. From the App Launcher, find and select **Vlocity Product Designer**.
2. Select your product from the product list.
3. From the Structure tab, click the container that has your product's name.
4. In the Edit Relationship pane, enter a value for Max Quantity.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note Ensure that the value that you enter is higher than the quantity.
5. Save your changes.