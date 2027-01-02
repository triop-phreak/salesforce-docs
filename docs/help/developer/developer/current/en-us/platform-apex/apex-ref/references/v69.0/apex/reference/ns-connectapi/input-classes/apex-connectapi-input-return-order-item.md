---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad82efd0e1b9cd1949ad30bcd7421ca6932f6928da0440687893ab8ed4ccfa55
title: ConnectApi.ReturnOrderItemInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-return-order-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-return-order-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f446f50cc7eb6f540aceea7581e06531ba03ed7367c3bc4a8b61cd133a93ee28
products:
  - Salesforce Platform
---

# ConnectApi.ReturnOrderItemInputRepresentation

ID of a ReturnOrderLineItem and instructions for updating it. After the update, the ReturnOrderLineItem is read-only. Any remaining quantity to be returned is added to a new ReturnOrderLineItem.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`quantityReceived`|Double|The quantity of the ReturnOrderLineItem that has been received. The value must be zero or greater. This value isn’t used by any standard features, but is provided for use in customizations.|Optional|52.0|
|`quantityRejected`|Double|The quantity of the ReturnOrderLineItem that has been rejected for return. The value must be zero or greater. This value isn’t used by any standard features, but is provided for use in customizations.|Optional|52.0|
|`quantityReturned`|Double|The quantity of the ReturnOrderLineItem that has been returned. The value must be greater than zero. If this value plus quantityToCancel is less than the expected return quantity, then the remaining quantity to be returned is added to a new ReturnOrderLineItem.|Required|52.0|
|`quantityToCancel`|Double|The quantity of the ReturnOrderLineItem to remove because it’s not being returned. The value must be zero or greater. If this value plus quantityReturned is less than the expected return quantity, then the remaining quantity to be returned is added to a new ReturnOrderLineItem.|Optional|52.0|
|`reasonForRejection`|String|The reason why the rejected quantity, if any, was rejected. This value isn’t used by any standard features, but is provided for use in customizations.|Optional|52.0|
|`returnOrder​LineItemId`|String|The ID of the ReturnOrderLineItem.|Required|52.0|

**See Also**  


-   [ConnectApi.ReturnItemsInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-return-items.md)
-   [returnItems(returnOrderId, returnItemsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-returnorder-static-methods.md#returnitemsreturnorderid-returnitemsinput)

