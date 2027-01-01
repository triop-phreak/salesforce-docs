---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc3bceae0332bc4b8974394ee50e208015c83c0f7abbb74eff98f6a3428d457d
title: Track Inventory Changes with Automated Transaction Logs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_it_srvcs_inventory_ledger.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_inventory_ledger.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c50a93b402d5db2fb81fcb5427fb24437a336163ee79b8b8070bba11c55b96ec
description: Automated transaction logs track inventory quantity changes across the asset lifecycle. Each ledger entry captures what changed, when it changed, and the business process that triggered the change, along with the related fulfillment order line item, asset activity, or return order line item.
products:
  - Cross Cloud
release: "264"
---
# Track Inventory Changes with Automated Transaction Logs

Automated transaction logs track inventory quantity changes across the asset lifecycle. Each ledger entry captures what changed, when it changed, and the business process that triggered the change, along with the related fulfillment order line item, asset activity, or return order line item.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with IT Service.

**Why:** Inventory changes weren't consistently tracked across an asset's full lifecycle, creating uncertainties where inventory could be incorrectly depleted without an audit trail. Now, the system automatically generates transaction records:

- Reserving inventory creates a Reserved transaction.
- Sending a fulfillment order logs an Outbound Shipped transaction.
- Receiving a fulfillment order logs a Delivered transaction.
- Receiving a return order logs an Order Received transaction.
- Marking an asset as damaged or on hold triggers an Adjusted transaction.

Each transaction includes a link to the related fulfillment order line item, asset activity, or return order line item. The link can also relate to an inventory item reservation or product transfer, establishing a complete audit chain. Accurate availability counts derived from product item inventory prevent assets from being allocated multiple times. If a single operation modifies multiple inventory categories, the system generates independent transaction records for each change. Product Item Transaction (PIT) records document Quantity On Hand changes, while Product Item Additional Transaction (PIAT) records document Quantity Allocated, Quantity Soft Reserved, Quantity Damaged, and Quantity On Hold changes.