---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75317f43ab1cb1f8135108b293286fe274a8fda6c1c11a2c533c5c7967dca426
title: ConnectApi.MultipleFulfillmentOrderOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-multiple-fulfillment-order-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-multiple-fulfillment-order-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de1fcf45f8b9b984232c7a719454509b820388e234afef8d7252478ac36f38fb
products:
  - Salesforce Platform
---

# ConnectApi.MultipleFulfillmentOrderOutputRepresentation

A list of responses for the individual FulfillmentOrder creation attempts from a request to create multiple fulfillment orders.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`invoicesMap`| | |50.0|
|`fulfillmentOrders`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​FulfillmentGroup​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-fulfillment-group-output.md)>|A list of response data for created and failed FulfillmentOrders.|50.0|

