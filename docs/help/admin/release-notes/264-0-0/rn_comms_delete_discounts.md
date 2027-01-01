---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d7d37c580846248077e1c8cdb68cc3c76e7166c10436e49b8881b27e25a109b
title: Delete Discounts on Large Enterprise Quotes and Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comms_delete_discounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_delete_discounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d005e8cd5c3bb87ab0a9efeab1a6f0107c05dfdf92ba75e2f589fba702b437b1
description: Keep your sales reps working in the cart when they remove a discount from an enterprise quote or order with up to 50,000 line items. For Standard Runtime carts that exceed a configurable line-item threshold, Enterprise Sales Management completes the removal in the background and notifies the rep. Previously, the same action often failed on large carts, which left the discount in place and stalled the deal.
products:
  - Cross Cloud
release: "264"
---
# Delete Discounts on Large Enterprise Quotes and Orders

Keep your sales reps working in the cart when they remove a discount from an enterprise quote or order with up to 50,000 line items. For Standard Runtime carts that exceed a configurable line-item threshold, Enterprise Sales Management completes the removal in the background and notifies the rep. Previously, the same action often failed on large carts, which left the discount in place and stalled the deal.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Enterprise Sales Management.

**How:** No additional setup is required. To change how many line items each background process handles, go to the **Vlocity CMT Administration** tab, and under Custom Settings, select **CPQ Configuration Setup**. Set `ESMBatchSizeForDeleteDiscount` to the number of line items that you want each process to handle. The default and recommended value is 50. To change the number of line items at which background processing starts, set `syncDeleteDiscountThreshold` to a value from 20 to 50. The default value is 20.