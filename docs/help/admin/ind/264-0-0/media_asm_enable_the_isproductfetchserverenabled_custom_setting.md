---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b1ed5f4af60b25ef2be86584d82e580b31906b17046493f56a05b8382c9d923
title: Enable the isProductFetchServerEnabled Custom Setting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_enable_the_isproductfetchserverenabled_custom_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_enable_the_isproductfetchserverenabled_custom_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 580f5a4d3db652ef60a1c6098829976145191f878056c813cd8d83b53b8c78e2
description: Create the isProductFetchServerEnabled custom setting and enable it for the optimized Fetch Products feature to work in your Advertising Sales Management org along with Industries CPQ.
products:
  - Media
release: "264"
---
# Enable the isProductFetchServerEnabled Custom Setting

Create the isProductFetchServerEnabled custom setting and enable it for the optimized Fetch Products feature to work in your Advertising Sales Management org along with Industries CPQ.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

By default, Advertising Sales Management uses the cache layer. However, when you enable the isProductFetchServerEnabled custom setting, then Advertising Sales Management uses Industries CPQ.

Enable isProductFetchServerEnabled if you're using a combination of Industries CPQ and the database for the optimized Fetch Products feature on Advertising Sales Management. You can use this combination if the number of products in your org is so high that the cache size causes issues with your system.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note If you enable the isProductFetchServerEnabled custom setting, you are not required to clear the cache after you update the product information, to ensure that the latest products are available in the media planning grid.

1. From Setup, in the Quick Find box, enter Custom Settings and then select **Custom Settings**.
2. Click Manage next to Media Configuration.
3. Click **Edit** for the isProductFetchServerEnabled custom setting.
4. Select **Setup Value**, and then save your changes.