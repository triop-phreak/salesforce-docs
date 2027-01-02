---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 886d841adc0eee67efcb193951c00751a64637e97f1b9f3a40e1b4cc780f057e
title: ConnectApi.FulfillmentGroupInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-fulfillment-group.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-fulfillment-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 171e91948b402fdc0019ad85f54bb6e994bee28d42a29157a860cae8e28d7597
products:
  - Salesforce Platform
---

# ConnectApi.FulfillmentGroupInputRepresentation

A list of OrderItemSummaries to be fulfilled together, and the fulfillment location to handle them. The fulfillment type is one of the values defined for the Type field on the FulfillmentOrder object, such as “Warehouse” or “Retail Store.” The specified type is assigned to the FulfillmentOrder for this fulfillment group.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`fulfilledFrom​LocationId`|String|ID of the fulfillment location.|Required|48.0|
|`fulfillmentType`|String|Fulfillment type. One of the Type field values defined for FulfillmentOrders.|Required|48.0|
|`orderItem​Summaries`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​OrderItem​SummaryInput​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-order-item-summary.md)>|List of OrderItemSummaries.|Required|48.0|
|`referenceId`|String|Reference to this input for use in troubleshooting failures. This value is only used by the APIs for creating fulfillment orders for multiple order delivery group summaries.|Optional|50.0|

**See Also**  


-   [ConnectApi.FulfillmentOrderInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-fulfillment-order.md)
-   [createFulfillmentOrders(fulfillmentOrderInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-fulfillmentorder-static-methods.md#createfulfillmentordersfulfillmentorderinput)

