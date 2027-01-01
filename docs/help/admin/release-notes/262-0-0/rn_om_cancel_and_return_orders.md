---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e3b30451242a48642bf75ca7d7224d317acd959e8638be78dcbfd2c9db17d31
title: Cancel and Return Orders Without Disrupting Fulfillment Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_om_cancel_and_return_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_om_cancel_and_return_orders.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffa688ca5872e0aa989d5aa4aa84baf6ac4f0207589e0fa3fabf3a2970a1709f
description: Cancel digital items or return physical items from your orchestrated orders while keeping fulfillment plans intact. With new flows for Order Management, you can freeze a plan, cancel digital line items that haven't reached the point of no return, and process returns for physical items. After reconciliation, the plan is automatically updated and unfrozen. If you abandon a cancellation midway, use the unfreeze flow to recover and resume normal operations.
products:
  - Cross Cloud
release: "262"
---
# Cancel and Return Orders Without Disrupting Fulfillment Plans

Cancel digital items or return physical items from your orchestrated orders while keeping fulfillment plans intact. With new flows for Order Management, you can freeze a plan, cancel digital line items that haven't reached the point of no return, and process returns for physical items. After reconciliation, the plan is automatically updated and unfrozen. If you abandon a cancellation midway, use the unfreeze flow to recover and resume normal operations.

**Where:** This change applies to Order Management in Enterprise, Unlimited, and Developer editions.

**When:** This feature is available as of August 2026.

**Who:** You need the Order Management Growth license and the Revenue Cloud RevenueLifecycleManagementAddOn and DROAddOn licenses.

**How:** After setting up the base OMS–DRO integration, activate the freeze, unfreeze, and DRO cancel and return flows in Order Management.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note The standard (non-DRO) cancel and return flows aren't designed for mixed-product orders.