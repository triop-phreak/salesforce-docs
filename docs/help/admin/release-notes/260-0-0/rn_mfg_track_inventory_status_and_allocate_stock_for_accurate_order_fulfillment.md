---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcfeeb6055436c3d954efcbad53b4b4a9765c81c777b1a269dc5138e123ec689
title: Allocate Inventory Efficiently Across Locations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_mfg_track_inventory_status_and_allocate_stock_for_accurate_order_fulfillment.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_track_inventory_status_and_allocate_stock_for_accurate_order_fulfillment.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1da71ccbc5cf0b671bc1a3895557f68add2abdf2f24c4d8c5e49f5a7dd0755cb
description: Manage inventory allocation for sales orders and work orders across multiple locations with accurate, real-time visibility. View stock statuses, such as on-hand, allocated, and available, and soft-reserve inventory for specific orders. Assign inventory to orders to prevent overcommitment, and maintain accurate inventory visibility, even during high-volume, concurrent transactions. This helps prevent stock conflicts, improves tracking accuracy, and supports smarter, more efficient fulfillment decisions.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Allocate Inventory Efficiently Across Locations

Manage inventory allocation for sales orders and work orders across multiple locations with accurate, real-time visibility. View stock statuses, such as on-hand, allocated, and available, and soft-reserve inventory for specific orders. Assign inventory to orders to prevent overcommitment, and maintain accurate inventory visibility, even during high-volume, concurrent transactions. This helps prevent stock conflicts, improves tracking accuracy, and supports smarter, more efficient fulfillment decisions.

**Where**: This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Manufacturing enabled.

**Who**: This feature is available to users with the Inventory Allocation and Inventory Search and Transfer permission sets.

**Why**: Tracking only the total on-hand quantity is often insufficient and can lead to over-promising and inaccurate order fulfillment. Allocating inventory with full visibility into inventory statuses allows you to clearly identify which portion of stock is truly available for new orders and which portion is already soft-reserved for existing commitments. This improves order fulfillment accuracy and supports more reliable operations.

**How**: Add the Inventory Allocation component to the Order and Work Order pages to view and create allocations for products available as line items.