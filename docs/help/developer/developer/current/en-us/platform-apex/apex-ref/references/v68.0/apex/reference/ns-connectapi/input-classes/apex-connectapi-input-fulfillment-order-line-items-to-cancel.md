---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28c478900227f66a5bb6601158e322be851a4f0a10a0252fa292d68c762b5351
title: ConnectApi.FulfillmentOrderLineItemsToCancelInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-fulfillment-order-line-items-to-cancel.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-fulfillment-order-line-items-to-cancel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0936e390b13fd1d7b4f1833379a8b48ded7af6746e793c335be24dcf5e73938b
products:
  - Salesforce Platform
---

# ConnectApi.FulfillmentOrderLineItemsToCancelInputRepresentation

A list of FulfillmentOrderLineItems and quantities to cancel.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`fulfillment​OrderLine​ItemsToCancel`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​FulfillmentOrder​LineItemInput​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-fulfillment-order-line-item.md)>|List of FulfillmentOrderLineItems and quantities.|Required|48.0|

**See Also**  


-   [cancelFulfillmentOrderLineItems(fulfillmentOrderId, cancelFulfillmentOrderLineItemsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-fulfillmentorder-static-methods.md#cancelfulfillmentorderlineitemsfulfillmentorderid-cancelfulfillmentorderlineitemsinput)

