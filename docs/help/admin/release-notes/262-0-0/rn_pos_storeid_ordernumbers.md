---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 723f27875f95b18fc8b4ce55b5dfbce383f5218daa90bccdaae0525ae4c5779c
title: Track Multistore Orders More Efficiently with Store ID in Order Numbers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_pos_storeid_ordernumbers.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_storeid_ordernumbers.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b6044074a56289fc4edbf88587dca8ab020b6556c7920b0c9afeb8d144aa106
description: Include store identifiers directly in order numbers for faster order tracking and fulfillment. You can customize the order number prefix to add the store ID automatically to every online order, eliminating extra lookup steps when processing orders from multiple locations.
products:
  - Cross Cloud
release: "262"
---
# Track Multistore Orders More Efficiently with Store ID in Order Numbers

Include store identifiers directly in order numbers for faster order tracking and fulfillment. You can customize the order number prefix to add the store ID automatically to every online order, eliminating extra lookup steps when processing orders from multiple locations.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Advanced | Order Number Range Config** and create a configuration. Add {storeId} to the prefix.

![Order Number Range Configurations Window in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_pos_orderNum.png)

#### See Also

- [_Salesforce Help:_ Set Up Order Number Prefixes for Point of Sale (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_order_number_range.htm&language=en_US)