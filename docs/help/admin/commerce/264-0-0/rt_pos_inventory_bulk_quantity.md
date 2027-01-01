---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0abcb390e24d0e84d8948b35925e34523715a79d2a872650c159ffd668c7f0c
title: Inventory Bulk Quantity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_inventory_bulk_quantity.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_bulk_quantity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06064a1df28be22399864e1ceb491ea54bcf0f4ea330a739eda09d3592861ce9
description: When scanning in inventory items during Blind Receiving or a Cycle Count, the PS POS app allows the user to manually enter a quantity for a scanned item so that each individual item does not need to be scanned. This is most helpful in scenarios where a large number of the same item must be scanned.
products:
  - Commerce
release: "264"
---
# Inventory Bulk Quantity

When scanning in inventory items during Blind Receiving or a Cycle Count, the PS POS app allows the user to manually enter a quantity for a scanned item so that each individual item does not need to be scanned. This is most helpful in scenarios where a large number of the same item must be scanned.

POS Build, Platform Support & Technical Prerequisites:

- Modern POS App build: 6.5.1 or above
- Platform Support: iPhone & iPad
- Offline Support: No

1. To enable Inventory Bulk Quantity, ensure that the `hasInventoryBulkQuantity` flag is enabled from Store Settings in the CMS.
2. When the `hasInventoryBulkQuantity` flag is enabled in the CMS, the interstitial shown below will be presented after each item is scanned during Blind Receiving or a Cycle Count. After entering the appropriate amount in the text field and tapping Confirm, the amount entered will be added to the quantity of the scanned product.

![Bulk quanity screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_bulk_quantity.png)

Note that when serialized inventory is enabled and a serialized product is scanned, the user will not be shown this interstitial and the user will not be able to manually input the quantity for such a product.