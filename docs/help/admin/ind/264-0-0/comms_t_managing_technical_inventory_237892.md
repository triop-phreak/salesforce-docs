---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c4422c24000ea82df9c641f49c539e93ee3543b619e01e8060158baaba8fcfe
title: Managing Technical Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_managing_technical_inventory_237892.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_managing_technical_inventory_237892.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bc98740e10cb85d45793c27d440463203be0ae224d15e5b3d85691d909e3ef2
description: Industries Order Management automatically creates and manages inventory items based on the actions generated during order decomposition.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Managing Technical Inventory

Industries Order Management automatically creates and manages inventory items based on the actions generated during order decomposition.

To view the inventory items, you can add the Inventory Items related list to the Account layout. The items are stored in the vlocity\_cmt\_\_InventoryItem\_\_c table. The name of the inventory item is provided by the LineNumber field from the Fulfillment Request Line of the order that created the inventory item.