---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d065be7b15c1ec23c6d18489632ac6a5452c68477746a6fc0e3c7470145c50a5
title: ConnectApi.FulfillmentOrderLineItemInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-fulfillment-order-line-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-fulfillment-order-line-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8d3a4544842988e60f11985beaad6c780b3cb0f26f7ba74d2e855b625219e67
products:
  - Salesforce Platform
---

# ConnectApi.FulfillmentOrderLineItemInputRepresentation

A FulfillmentOrderLineItem and quantity to cancel. You can cancel less than the full quantity, in which case you reallocate the canceled quantity to a different FulfillmentOrder.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`fulfillmentOrder​LineItemId`|String|ID of the FulfillmentOrderLineItem.|Required|48.0|
|`quantity`|Double|Quantity to cancel.|Required|48.0|

**See Also**  


-   [ConnectApi.FulfillmentOrderLineItemsToCancelInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-fulfillment-order-line-items-to-cancel.md)
-   [cancelFulfillmentOrderLineItems(fulfillmentOrderId, cancelFulfillmentOrderLineItemsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-fulfillmentorder-static-methods.md#cancelfulfillmentorderlineitemsfulfillmentorderid-cancelfulfillmentorderlineitemsinput)

