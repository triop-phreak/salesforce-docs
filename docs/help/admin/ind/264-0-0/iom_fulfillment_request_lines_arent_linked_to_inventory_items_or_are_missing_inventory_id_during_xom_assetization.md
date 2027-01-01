---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cd6d39cb618582becf1a93ea54b0f7e1c0d9972c5823027e0c48c194cd64f7e
title: Fulfillment Request Lines Aren't Linked to Inventory items or Are Missing Inventory Id during Assetization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/iom_fulfillment_request_lines_arent_linked_to_inventory_items_or_are_missing_inventory_id_during_xom_assetization.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.iom_fulfillment_request_lines_arent_linked_to_inventory_items_or_are_missing_inventory_id_during_xom_assetization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffccdc5796c6be5ed31475956ee86327d68212df2431ff215f41155eca16735e
description: This issue can happen if there are changes in DecompositionRelationship records that don't match the InventoryItemDecompositionRelationship.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Fulfillment Request Lines Aren't Linked to Inventory items or Are Missing Inventory Id during Assetization

This issue can happen if there are changes in DecompositionRelationship records that don't match the InventoryItemDecompositionRelationship.

Check that the source asset and destination inventory item data in the InventoryItemDecompositionRelationship records match the source and destination product in the relevant DecompositionRelationship record.