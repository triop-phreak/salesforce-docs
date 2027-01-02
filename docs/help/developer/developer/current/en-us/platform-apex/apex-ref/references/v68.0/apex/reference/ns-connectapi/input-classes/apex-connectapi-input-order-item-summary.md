---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0dbff40c47f80b4a99798c67d10a1a93b3966e3acd2ec23b269243c8f6533f89
title: ConnectApi.OrderItemSummaryInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-order-item-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-order-item-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc8a2b5788e2a14a6696f42a630a0de91b7f56f7c968ae83834bcb4c7283e085
products:
  - Salesforce Platform
---

# ConnectApi.OrderItemSummaryInputRepresentation

An OrderItemSummary and quantity.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`orderItem​SummaryId`|String|ID of the OrderItemSummary.|Required|48.0|
|`quantity`|Double|Quantity to include. Can't contain a fraction or a decimal.|Required|48.0|

**See Also**  


-   [ConnectApi.FulfillmentGroupInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-fulfillment-group.md)
-   [ConnectApi.FulfillmentOrderInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-fulfillment-order.md)
-   [createFulfillmentOrders(fulfillmentOrderInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-fulfillmentorder-static-methods.md#createfulfillmentordersfulfillmentorderinput)

