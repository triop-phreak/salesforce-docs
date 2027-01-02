---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa2e87030781919031b6f9d3c62a88eb360067e1084771b4cd470861d0c3de29
title: ConnectApi.ReturnOrderLineItemInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-return-order-line-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-return-order-line-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 805e54b48b013e40593654ada0122cbd42ae9cddb4736ae09d136ecdbdcea499
products:
  - Salesforce Platform
---

# ConnectApi.ReturnOrderLineItemInputRepresentation

Data for creating a ReturnOrderLineItem for an order item being returned, including data to create ReturnOrderLineItems representing any return fees associated with it.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`canReduceShipping`|Boolean|Whether to refund any associated shipping charge.|Required|50.0|
|`orderItemSummaryId`|String|ID of the associated OrderItemSummary. If the OrderItemSummary already has an associated ReturnOrderLineItem, then you must specify a different `reasonForReturn`. Duplicating the reason breaks the financial calculations.|Required|50.0|
|`quantityExpected`|Double|Quantity expected to be returned. This value also applies to any fees specified in `returnOrderLineItemFees`.|Required|50.0|
|`quantityReceived`|Double|Quantity already physically returned.|Optional|50.0|
|`reasonForReturn`|String|Reason for the return. The value must match an entry in both the OrderSummaryChange Reason field and the ReturnOrderLineItem object’s ReasonForReturn picklist.|Required if the `returnOrder​LifeCycleType` is MANAGED.|50.0|
|`returnOrder​LineItemFees`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ReturnOrder​LineItemFee​InputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-return-order-line-item-fee.md)>|List of input data for return fees associated with the order item being returned. A ReturnOrderLineItem of Type Fee is created to represent each fee.|Optional|56.0|

**See Also**  


-   [ConnectApi.ReturnOrderInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-return-order.md)
-   [createReturnOrder(returnOrderInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-returnorder-static-methods.md#createreturnorderreturnorderinput)

