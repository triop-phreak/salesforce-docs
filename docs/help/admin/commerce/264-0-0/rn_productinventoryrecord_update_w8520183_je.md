---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 596ee791f308ebf815cf9edf50b8105cb7ee3ba03c17faf7f63462451f1d16bc
title: Change Inventory Allocation with dw.catalog.ProductInventoryRecord
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_productinventoryrecord_update_w8520183_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_productinventoryrecord_update_w8520183_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8662d3778739d25b69bf2336a16b4b0be4d008ab23c8294b2f319cf584977bd
description: With compatibility mode 21.7, you can change inventory allocation and prevent undesired allocation changes during storefront and shopper calls.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Change Inventory Allocation with `dw.catalog.ProductInventoryRecord`

With compatibility mode 21.7, you can change inventory allocation and prevent undesired allocation changes during storefront and shopper calls.

How: The `dw.catalog.ProductInventoryRecord` class has these updates.

- The already-deprecated method `getOnHand()` has been removed.
- The allocation amount now requires a reset date. For this reason, the `setAllocation(allocationAmount, allocationResetDate)` method has replaced `setAllocation(allocationAmount)`, which has been removed.
- Product inventory records are now read-only in a storefront context, so you can no longer call these methods within a storefront context:
    - `setAllocation(allocationAmount, allocationResetDate)`
    - `setBackorderable(boolean)`
    - `setInStockDate(Date)`
    - `setPerpetual(boolean)`
    - `setPreorderable(boolean)`
    - `setPreorderBackorderAllocation(double)`