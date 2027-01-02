---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47dc9c24ddc050c947a40d449877976ee7efdb1b1a7852157779f8f7ebcf208c
title: ConnectApi.InnerEnsureFundsAsyncInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-inner-ensure-funds-async.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-inner-ensure-funds-async.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e20a6288a4ecb598bd16139de6769f35b2f299c5187705d97a4eb69bbc189704
products:
  - Salesforce Platform
---

# ConnectApi.InnerEnsureFundsAsyncInputRepresentation

ID of an Invoice and ID of the associated OrderSummary.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`invoiceId`|String|ID of the Invoice to ensure funds for.|Required|56.0|
|`isAllowPartial`|Boolean|If true, the invoice can be funded through multiple, partial payments. Optionally, define a sequence to capture multiple payments. If false, the invoice must be funded through a single payment. Default value is false.|Required|60.0|
|`isConsiderReservedBalanceAmount`|Boolean|If true, the reserved balance amount is used for the Order Summary to fund the invoice. If not enough reserved balance amount, any available balance that isn’t reserved by another Order Summary is used. If false, any available balance is used.|Optional|59.0|
|`orderSummaryId`|String|ID of the OrderSummary associated with the Invoice.|Required|56.0|
|`sequences`|String|The payment sequence in which the funds are captured for the invoice.|Optional|60.0|

**See Also**  


-   [multipleEnsureFundsAsync(multipleEnsureFundsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#multipleensurefundsasyncmultipleensurefundsinput)
-   [ConnectApi.MultipleEnsureFundsAsyncInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-multiple-ensure-funds-async.md)

