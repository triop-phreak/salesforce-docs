---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d901901941784714e04c4e9b1132e26ec171c77c6cf4e4ba6100567c01004ace
title: ConnectApi.FulfillmentGroupOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-fulfillment-group-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-fulfillment-group-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01520debb21d9f67ab43437c0d41ff088e0bc45241cd735b401be05a4311f258
products:
  - Salesforce Platform
---

# ConnectApi.FulfillmentGroupOutputRepresentation

Information about one FulfillmentOrder from a request to create fulfillment orders from multiple OrderDeliveryGroupSummaries. If the FulfillmentOrder was created, then its ID is returned. If it failed, then data from the input is returned so you can resubmit it.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`fulfilledFromLocationId`|String|(Creation failed) The input FulfilledFromLocationId.|50.0|
|`fulfillmentOrderId`|String|The FulfillmentOrderId from the successfully created FulfillmentOrder.|50.0|
|`fulfillmentType`|String|(Creation failed) The input FulfillmentType.|50.0|
|`orderDeliveryGroup​SummaryId`|String|(Creation failed) The input OrderDeliveryGroupSummaryId.|50.0|
|`orderItemSummaries`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​OrderItemSummary​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-item-summary-output.md)>|(Creation failed) The input list of OrderItemSummaries.|50.0|
|`orderSummaryId`|String|(Creation failed) The input OrderSummaryId.|50.0|
|`referenceId`|String|The referenceId from the FulfillmentGroup input representation. Use this value to troubleshoot a failure.|50.0|

