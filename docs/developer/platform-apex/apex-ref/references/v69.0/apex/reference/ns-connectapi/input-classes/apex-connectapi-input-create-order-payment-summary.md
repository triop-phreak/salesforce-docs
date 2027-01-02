---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abdbbc049d0968ca229d5f61c3a318cc78e9b2fb001301472900ec38dca8cefc
title: ConnectApi.CreateOrderPaymentSummaryInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-create-order-payment-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-create-order-payment-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28739e4f2865d753fb1f7dbe6bc0aaff803914a727393680bb3756796e779b86
products:
  - Salesforce Platform
---

# ConnectApi.CreateOrderPaymentSummaryInputRepresentation

An OrderSummary for which to create an OrderPaymentSummary, with the payment authorization or payments to include in it.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`orderSummaryId`|String|ID of the OrderSummary.|Required|48.0|
|`name`|String|Name of the OrderPaymentSummary.|Optional|66.0|
|`payment​AuthorizationId`|String|ID of the payment authorization.|Either a payment authorization or at least one payment is required.|48.0|
|`paymentIds`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|List of IDs of the payments.|Either a payment authorization or at least one payment is required.|48.0|

**See Also**  


-   [createOrderPaymentSummary(orderPaymentSummaryInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-orderpaymentsummary-static-methods.md#createorderpaymentsummaryorderpaymentsummaryinput)

