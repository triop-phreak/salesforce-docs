---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08e3d8363acf3d74abec78c04aa65e6299e24592f120492076dc94cbd677f4b5
title: ConnectApi.ReturnItemsOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-return-items-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-return-items-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6d39d856438eac7789f7a36f22e7b55113729cb3c2380b4a53fdb8dcfae0fcc
products:
  - Salesforce Platform
---

# ConnectApi.ReturnItemsOutputRepresentation

Output of Return Items. Includes the ID of the generated change order for items and delivery charges being returned, as well as the ID of the generated change order for any charged return fees. Also includes information about any ReturnOrderLineItems that were created to represent remaining return quantities.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`changeOrderId`|String|ID of the change order created by processing the ReturnOrderLineItems representing returned items and delivery charges. Use this change order to create a credit memo.|52.0|
|`feeChangeOrderId`|String|ID of the change order created by processing the ReturnOrderLineItems representing return fees. Use this change order to create an invoice.|56.0|
|`RefundInstructionsHint`|String|Stores a JSON representation of the payment credit and refund sequences for ensure credit and ensure refund.|65.0|
|`returnLineItem​Splits`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ReturnOrderItem​SplitLine​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-return-order-item-split-line-output.md)>|List of properties representing any remaining quantities from partial returns processed by this call. It includes order items, delivery charges, and return fees. Each element of the list includes the ID of a split ReturnOrderLineItem and the ID of the partially processed ReturnOrderLineItem whose remaining quantity it holds.|52.0|

**See Also**  


-   [returnItems(returnOrderId, returnItemsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-returnorder-static-methods.md#returnitemsreturnorderid-returnitemsinput)

