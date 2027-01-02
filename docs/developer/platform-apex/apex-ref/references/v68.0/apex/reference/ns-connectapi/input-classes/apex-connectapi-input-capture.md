---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5aaceaea5239acfe0f1874643fd6d4b040524e319651e7689d44eb5025d33518
title: ConnectApi.CaptureRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-capture.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-capture.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15fa83195da943cc265698c2d6557b77e1e793e7e7e47451c1c03e18fa7333ff
products:
  - Salesforce Platform
---

# ConnectApi.CaptureRequest

Payment capture input consumed by the payment capture service.

Subclass of [ConnectApi.BaseRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-gateway-callable-base.md).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`accountId`|String|ID of the account linked to the capture request.|Optional|50.0|
|`amount`|Double|Amount captured from the previous authorization.|Required|50.0|
|`clientContext`|String|Context for payment APIs. Used for a payment caller to re-establish context.|Optional|50.0|
|`comments`|String|Comments for the payment capture.|Optional|50.0|
|`effectiveDate`|Datetime|Date when the payment becomes effective.|Optional|50.0|
|`isFinalCapture`|Boolean|Indicates whether the current capture payment transaction is the final request (`true`) or not (`false`). Default value is `false`, but it also depends on the card type associated with the payment authorization.|Optional|64.0|
|`paymentGroup`|[`ConnectApi.​PaymentGroup​Request`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-payment-group.md)|Details about the payment group record associated with the payment request.|Optional|50.0|

