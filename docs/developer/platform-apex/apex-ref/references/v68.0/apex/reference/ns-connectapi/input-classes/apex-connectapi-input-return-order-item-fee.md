---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3ebedeabd22894c470dd012d296b1508d087d8a0081379a375b022a1c6140c2
title: ConnectApi.ReturnOrderItemFeeInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-return-order-item-fee.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-return-order-item-fee.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db32f88cc0e586919d84a5c2fe6ad4745c05aa8a6ff739689e85839a217ceaa6
products:
  - Salesforce Platform
---

# ConnectApi.ReturnOrderItemFeeInputRepresentation

ID of a ReturnOrderLineItem representing a return fee, and instructions for updating it. After the update, the ReturnOrderLineItem is read-only. Any remaining quantity of the fee to be processed is added to a new ReturnOrderLineItem.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`quantityReturned`|Double|Quantity of the ReturnOrderLineItem to process. When the fee is a fixed amount, the charge is determined by multiplying the total fee amount by this value divided by the expected quantity. For example, if the fee amount is $10 and the expected quantity is 2, then if the `quantityReturned` is 1, $5 is charged. This value normally equals the quantity returned of the ReturnOrderLineItem for the returned item that the fee applies to. The value must be greater than zero. If this value plus `quantityToCancel` is less than the expected quantity, then the remaining quantity to be returned is added to a new ReturnOrderLineItem.|Required|56.0|
|`quantityToCancel`|Double|Quantity of the ReturnOrderLineItem to remove. This value normally equals the quantity canceled of the ReturnOrderLineItem for the returned item that the fee applies to. This value can also be used to cancel a portion of the fee. The value must be zero or greater. If this value plus `quantityReturned` is less than the expected quantity, then the remaining quantity to be returned is added to a new ReturnOrderLineItem.|Required|56.0|
|`returnOrder​LineItemId`|String|ID of the ReturnOrderLineItem representing the return fee.|Required|56.0|

**See Also**  


-   [ConnectApi.ReturnItemsInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-return-items.md)
-   [returnItems(returnOrderId, returnItemsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-returnorder-static-methods.md#returnitemsreturnorderid-returnitemsinput)

