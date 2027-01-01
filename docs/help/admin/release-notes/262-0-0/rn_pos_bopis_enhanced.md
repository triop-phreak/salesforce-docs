---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 709cde77ca023c459caf197174d62592f46ba4d4e839180e4dfafd6af4d20f44
title: Streamline In-Store Fulfillment with Enhanced BOPIS Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_pos_bopis_enhanced.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_bopis_enhanced.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ef929b35ac7993dfeef049402c187e830b74eb00cefa6e8f6d7c2881729da61
description: Optimize store operations by managing item cancellations directly within the packing workflow. Store associates can process full or partial item cancellations during packing, reprint identical packing slips, and release canceled order inventory back to stock by using the new unpack flow. The app also surfaces pickup deadlines so your team can prioritize expiring orders.
products:
  - Cross Cloud
release: "262"
---
# Streamline In-Store Fulfillment with Enhanced BOPIS Flows

Optimize store operations by managing item cancellations directly within the packing workflow. Store associates can process full or partial item cancellations during packing, reprint identical packing slips, and release canceled order inventory back to stock by using the new unpack flow. The app also surfaces pickup deadlines so your team can prioritize expiring orders.

**Where:** This change applies to Point of Sale.

**How:** In CMS, edit an app config and go to **Modules | BOPIS / Store Fulfillment**. Turn on **BOPIS Item Level Cancelation** and **Enable Item Level Cancellations for BOPIS in Pack Flow**.

![BOPIS configuration in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_12.3_pos_cancelbopis.png)

#### See Also

- [_Salesforce Help:_ Manage Buy Online, Pickup In Store (BOPIS) Orders in Point of Sale (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_fulfill_bopis.htm&language=en_US)