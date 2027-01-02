---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 061f1de5c659819370c315ef73bd29ce03a8d8bb7d2401e92d9b321fdb7f3959
title: ConnectApi.OrderItemSummaryOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-order-item-summary-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-item-summary-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a575b20ace2b8406a9299e906112908b49eb3f929b497d1bb370a31329a25ee7
products:
  - Salesforce Platform
---

# ConnectApi.OrderItemSummaryOutputRepresentation

Details of an OrderItemSummary from a failed FulfillmentOrder in a create multiple fulfillment orders request.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)>|List of errors specific to the OrderItemSummary, if any.|50.0|
|`orderItemSummaryId`|String|ID of the OrderItemSummary.|50.0|
|`quantity`|Double|Quantity of the OrderItemSummary.|50.0|

