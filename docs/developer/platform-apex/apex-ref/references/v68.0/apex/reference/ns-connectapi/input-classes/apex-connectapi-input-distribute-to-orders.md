---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8b0a784bbe08ee17935f40d15190e0926b50ee43a0725adec0895bbef6bf596
title: ConnectApi.DistributeToOrdersInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-distribute-to-orders.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-distribute-to-orders.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4424602cc4c03b4d5e7922b2f183675b36727a81ae9b5dd88a34f00be0ac0dbd
products:
  - Salesforce Platform
---

# ConnectApi.DistributeToOrdersInputRepresentation

Input representation of a single element within the Distribute To Orders list.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`externalOrderId`|String|ID of the external order.|Required|58.0|
|`itemQuantities`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ItemQuantityInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-item-quantity.md)>|List of order item quantities.|Required|58.0|

