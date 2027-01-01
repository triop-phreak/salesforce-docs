---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4ae4319958878736a8fa2dffd56349938a7fb5fa6c0b0f9d3d3fc6b0d8c1b77
title: Impact of Technical Inventory on Fulfillment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_impact_of_technical_inventory_on_fulfillment_237849.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_impact_of_technical_inventory_on_fulfillment_237849.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 454cbca96a1ca3cd30900fc2a064a19ec820c7f7532760656b5184689ed21f32
description: The Inventory Items are objects stored in the database and modified during fulfillment. As such, they keep their values in-between orders.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Impact of Technical Inventory on Fulfillment

The Inventory Items are objects stored in the database and modified during fulfillment. As such, they keep their values in-between orders.

The Fulfillment Request Lines generated for technical products are used during fulfillment. They can build the payloads for the callout sent to external fulfillment systems. Fulfillment Request Lines can store and maintain data, which is transient and does not need to be assetized or copied to the corresponding inventory item. There are situations when you need to propagate data from Fulfillment Request Lines to Assets for reporting purposes, or for Customer Service Representatives to use later.