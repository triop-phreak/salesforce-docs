---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b80cf7cfb91d0a15b2dcd28ef5b722d8c531af07b713bd96837069eb2e805285
title: ConnectApi.SequenceOrderPaymentSummaryInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-sequence-order-payment-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-sequence-order-payment-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0957c83eb959f4e84f563775a7fd226682b4c049e05a6bfb7f3737b4648fd76c
products:
  - Salesforce Platform
---

# ConnectApi.SequenceOrderPaymentSummaryInputRepresentation

Amount to apply to specified OrderPaymentSummary as part of a payment or refund.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`amount`|Double|Amount to apply to the OrderPaymentSummary.|Optional|56.0|
|`orderPayment​SummaryId`|String|ID of the OrderPaymentSummary to apply the Amount to.|Required|56.0|

**See Also**  


-   [ensureRefundsAsync(orderSummaryId, ensureRefundsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#ensurerefundsasyncordersummaryid-ensurerefundsinput)
-   [ConnectApi.EnsureRefundsAsyncInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-ensure-refunds-async.md)

