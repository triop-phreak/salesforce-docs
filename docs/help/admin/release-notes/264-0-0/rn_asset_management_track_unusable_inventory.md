---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 498f885b956c96294a5249934b895f74bd39553a25584720ae8a79157df014ce
title: Track Unusable Inventory to Maintain Accurate Available Stock Levels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_asset_management_track_unusable_inventory.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_asset_management_track_unusable_inventory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25e37c98a4adc56856ab4f9fb4668512a01882227fa74f05de134b56b24d7b5e
description: Capture and classify inventory that is damaged, expired, lost, or otherwise unusable during receiving and inventory transfer, reflect its impact on available quantity, and preserve traceable quantity-change history, including for batch and serialized products.
products:
  - Cross Cloud
release: "264"
---
# Track Unusable Inventory to Maintain Accurate Available Stock Levels

Capture and classify inventory that is damaged, expired, lost, or otherwise unusable during receiving and inventory transfer, reflect its impact on available quantity, and preserve traceable quantity-change history, including for batch and serialized products.

**Where:** This change applies to Lightning Experience across multiple clouds where Asset Service Lifecycle Management is enabled.

**Who:** This feature is available to users with the Inventory Search and Transfer or Inventory Replenishment User permission sets.

**Why:** Track damaged, expired, lost, or stolen goods separately so your available inventory reflects what you can actually fulfill without custom fields or manual workarounds. For example, a distributor receives 1,000 units, records 100 as damaged and 100 as expired, then transfers the expired stock to a junk location. Available quantity excludes the 200 unusable units, while their reasons and inventory changes remain traceable.

**How:** From Setup, in the Quick Find box, enter **Inventory Management General Settings**, and then enable **Inventory Management for Unusable Quantities**. Users can then categorize inventory as unusable during receiving and transfer operations by selecting an Inventory Status and a Status Reason (Damaged, Expired, Lost, Stolen, or custom values).