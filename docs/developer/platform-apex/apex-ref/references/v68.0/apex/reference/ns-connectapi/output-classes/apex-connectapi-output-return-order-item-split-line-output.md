---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89c0b3a0602976eea9fb23d2fb285ae69631ac5a056367b640186ecc3ce79224
title: ConnectApi.ReturnOrderItemSplitLineOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-return-order-item-split-line-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-return-order-item-split-line-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7914df8ae2274675abc511cd2caf83c2c4199d20c459ef0d405b604cb454a185
products:
  - Salesforce Platform
---

# ConnectApi.ReturnOrderItemSplitLineOutputRepresentation

After a change order is created for a ReturnOrderLineItem, that ReturnOrderLineItem is read-only. If the Return Items API is used to return a partial quantity, it creates a new “split” ReturnOrderLineItem to hold the remaining quantity to be returned. In that case, it returns this output property, which contains the IDs of the original and split ReturnOrderLineItems.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`newReturnOrderItemId`|String|ID of the new ReturnOrderLineItem that holds the remaining return quantity.|52.0|
|`original​ReturnOrderItemId`|String|ID of the original ReturnOrderLineItem.|52.0|

**See Also**  


-   [ConnectApi.ReturnItemsOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-return-items-output.md)
-   [returnItems(returnOrderId, returnItemsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-returnorder-static-methods.md#returnitemsreturnorderid-returnitemsinput)

