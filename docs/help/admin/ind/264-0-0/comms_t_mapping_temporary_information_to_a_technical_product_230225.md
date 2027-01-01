---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c35100cc21be2da5f2c29a024de3b3f716a165dc3e1a149cf9c6e007743657c
title: Mapping Temporary Information to a Technical Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_mapping_temporary_information_to_a_technical_product_230225.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_mapping_temporary_information_to_a_technical_product_230225.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21b1e9f13eee54120ae5d9c64fc1faf2934e34b48b0f40c2fb0bd464772d186b
description: You can use the Order Management Decomposition Relationship screen to map virtually any field or attribute from the source to the target.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Mapping Temporary Information to a Technical Product

You can use the Order Management Decomposition Relationship screen to map virtually any field or attribute from the source to the target.

In doing so, avoid mapping the action for use in orchestration conditions. This is not recommended because it might impact the Move, Add, Change, Delete (MACD) scenarios. Issues may appear after running a sequence of orders.

For example, a customer may require a certain outcome when the action is “Disconnect”. One solution is to map the action to an RFS attribute and then use the value during orchestration. The new fulfillment process may proceed without error at first. However, the new MACD action is “Add”, so this value is assetized in the technical inventory item. The next MACD order that does not change the order item would have the value of “NoChange”, which is different from the already assetized “Add”. As such, the Order Management decomposition process sets the action to “Modify” for the corresponding fulfillment request, which is not the expected action.