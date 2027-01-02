---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5987b2c861a8b68db81f67a53d3dc1c13082778f2acd35a78dabec4a996bd4e1
title: ConnectApi.FulfillmentOrderInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-fulfillment-order.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-fulfillment-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 368514aa3cff29635e522d3b7b5baad9706032720287603c98d7fc820296a944
products:
  - Salesforce Platform
---

# ConnectApi.FulfillmentOrderInputRepresentation

An OrderDeliveryGroupSummary that defines a delivery method and recipient, and a list of fulfillment groups to assign to FulfillmentOrders. Each fulfillment group is a set of OrderItemSummaries that match the OrderDeliveryGroupSummary and share the same fulfillment location. The method creates a FulfillmentOrder for each fulfillment group and a FulfillmentOrderLineItem for each OrderItemSummary.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`defaultActivationStatus`|String|Default activation status for a new fulfillment order. If you don't specify a value, the default value is `Allocated`, which belongs to the `Activated` status category. This default can be changed, but the replacement status must also have a status category of `Activated`.|Optional|58.0|
|`fulfillmentGroups`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​FulfillmentGroup​Input​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-fulfillment-group.md)>|List of fulfillment groups that specify the OrderItemSummaries and fulfillment locations.|Required|48.0|
|`orderDelivery​GroupSummaryId`|String|ID of the OrderDeliveryGroupSummary.|Required|48.0|
|`orderSummaryId`|String|ID of the OrderSummary.|Required|48.0|

**See Also**  


-   [createFulfillmentOrders(fulfillmentOrderInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-fulfillmentorder-static-methods.md#createfulfillmentordersfulfillmentorderinput)

