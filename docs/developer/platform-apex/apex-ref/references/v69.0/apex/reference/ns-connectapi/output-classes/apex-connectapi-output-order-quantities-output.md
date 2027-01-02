---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b7708f81cdcd092c59ea2a0cc50920718a970e3f2a3443d8eeb11c54ad66863
title: ConnectApi.OrderQuantitiesOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-order-quantities-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-quantities-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abafc27e8bb6135a359052aa743d1f7cd2659b92fa5589a0a2b516bd37f89600
products:
  - Salesforce Platform
---

# ConnectApi.OrderQuantitiesOutputRepresentation

Output groupings of items in an order

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`externalOrderId`|String|String representation of the grouping of SKUs.|58.0|
|`itemQuantities`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`>ConnectApi.ItemQuantityOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-item-quantity-output.md)>|List of items and quantities.|58.0|

