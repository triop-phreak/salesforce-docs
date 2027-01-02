---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ddb96edad5c6e63089b41cc5ac831130d6080177d879ca175b8e443f106635b
title: ConnectApi.EnsureFundsAsyncInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-ensure-funds-async.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-ensure-funds-async.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 012ca11d4ce0c119295d17da363f7215367bb234b80b10efc7333f0e19de6dd6
products:
  - Salesforce Platform
---

# ConnectApi.EnsureFundsAsyncInputRepresentation

ID of an Invoice to ensure funds for and apply them to.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`invoiceId`|String|ID of the Invoice.|Required|48.0|
|`isAllowPartial`|Boolean|If true, the invoice can be funded through multiple, partial payments. Optionally, define a sequence to capture multiple payments. If false, the invoice must be funded through a single payment. Default value is false.|Required|60.0|
|`isConsiderReservedBalanceAmount`|Boolean|If true, the reserved balance amount is used for the Order Summary to fund the invoice. If not enough reserved balance amount, any available balance that isn’t reserved by another Order Summary is used. If false, any available balance is used.|Optional|59.0|
|`sequences`|String|The payment sequence in which the funds are captured for the invoice.|Optional|60.0|

**See Also**  


-   [ensureFundsAsync(orderSummaryId, ensureFundsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#ensurefundsasyncordersummaryid-ensurefundsinput)

