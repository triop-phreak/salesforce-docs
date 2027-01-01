---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1544964fca9252cdd326b2717d7ac447d25ed83e266fdb8ed55c9a6de7c46dcc
title: Set Up the External Data Source and the External Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/external_object_change_tracking_example_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.external_object_change_tracking_example_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6b63eb46b510a3aadc234605c8b7042553b1cb40dbd95ae09f53839b134390c
description: Codey Outfitters has an OData 4.0 service for its inventory. The company connects its Salesforce org to the inventory by creating an external data source called Gear Inventory and creating an external object called Products.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Set Up the External Data Source and the External Object

Codey Outfitters has an OData 4.0 service for its inventory. The company connects its Salesforce org to the inventory by creating an external data source called Gear Inventory and creating an external object called Products.

The Products external object provides the following data.

- Name (product name)
- UnitPrice (current price)
- Stock (number of items in stock)
- OrderLimit (limit for each order)

To track changes, Codey Outfitters selects **Eligible for External Change Data Capture** for the Gear Inventory external data source. It then enables **Track Data Changes** on the Products external object.