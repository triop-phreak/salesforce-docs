---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 055af9b57ffaaf81495ec58ceb2ac5bf5d56081167a31be6ce109c8eb0c57418
title: New and Changed Objects for Manufacturing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_new_and_changed_objects_for_manufacturing.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_new_and_changed_objects_for_manufacturing.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84ebc36911fbdafc48c71ff26ef8869d632be5e0d9b49ae7fef5b7ae71dbbe74
description: Do more with the new and updated Manufacturing objects.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Objects for Manufacturing

Do more with the new and updated Manufacturing objects.

## Changed Objects

Specify the purchase order associated with the Goods Received Note

Use the new Purchase Order field on the Goods Received Note object.

Specify the context in which the Goods Received Note is created

Use the new Usage Type field on the Goods Received Note object.

Specify the quantity received during the most recent inventory synchronization

Use the new Last Synced Inventory Received Quantity field on the Goods Received Note Item object.

Specify the current status of the inventory synchronization process for this item

Use the new Inventory Sync Status field on the Goods Received Note Item object.

Specify the details about the inventory synchronization, such as the reason for a synchronization failure

Use the new Inventory Sync Message field on the Goods Received Note Item object.

Specify the product item associated with this Goods Received Note item

Use the new Product Item field on the Goods Received Note Item object.

## New Objects

**Stores production batch level details for a Goods Received Note (GRN) item**

Use the new Goods Received Note Item Production Batch object.

**Stores an individual serialized unit received against a GRN item**

Use the new Goods Received Note Item Serialized Product object.

**Stores inventory reservations performed on a specific product batch for a given item reservation source**

Use the new Inventory Batch Item Reservation object.

**Stores inventory reservations for a specific item instance or serialized product for a given item reservation source**

Use the new Inventory Item Instance Reservation object.