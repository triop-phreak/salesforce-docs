---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a18417abd76fb4a95f958569c9a0ee59f46071c882af6224888c93cd0685c2d8
title: Prioritize Orders and Reduce Late Fulfillments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_pos_order_sla.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_order_sla.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5da4e8a4a0e4f397f7869bc3b2faf47e4b1ebf263400661953ba3e32bac7ffef
description: Get the visibility you need to handle pickup and shipping orders in the right order. The POS app now highlights time-sensitive orders in the fulfillment list. A green indicator shows that an order is on track, an orange indicator shows that it’s nearing the deadline, and a red indicator shows that the deadline has passed.
products:
  - Cross Cloud
release: "262"
---
# Prioritize Orders and Reduce Late Fulfillments

Get the visibility you need to handle pickup and shipping orders in the right order. The POS app now highlights time-sensitive orders in the fulfillment list. A green indicator shows that an order is on track, an orange indicator shows that it’s nearing the deadline, and a red indicator shows that the deadline has passed.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Store Management | Store Settings | Store Fulfillment**. Enter a value for the **Pickup SLA Threshold** field. For example, if the pickup deadline is 24 hours and the threshold is 80, the order is marked with an orange indicator after 19 hours and 12 minutes.

![Pickup SLA Threshold Setting in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_comm_pos_order_sla.png)

#### See Also

- [_Salesforce Help:_ Configure Status Indicators for Pickup Orders (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_fulfill_status_indicators.htm&language=en_US)