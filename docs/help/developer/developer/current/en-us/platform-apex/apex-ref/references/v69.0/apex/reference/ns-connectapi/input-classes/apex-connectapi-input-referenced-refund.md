---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2dcebbd21eb3ca9df9c15803d9da97d6e5f9fa09c02ab4b7b4d1b780606b5547
title: ConnectApi.ReferencedRefundRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-referenced-refund.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-referenced-refund.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32ffb2c4f47602b44a3445398fd4351b731dc7bf326deb4979c642aed11c6c25
products:
  - Salesforce Platform
---

# ConnectApi.ReferencedRefundRequest

Referenced refund input.

Subclass of [ConnectApi.RefundRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-refund.md).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`accountId`|String|ID of the account linked to the referenced refund request.|Optional|50.0|
|`amount`|Double|Amount refunded.|Required|50.0|
|`clientContext`|String|Context for payment APIs. Used for a payment caller to re-establish context.|Optional|50.0|
|`comments`|String|Optional comments for the refund.|Optional|50.0|
|`effectiveDate`|Datetime|Date when the refund becomes effective.|Optional|50.0|
|`paymentGroup`|[`ConnectApi.​PaymentGroupRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-payment-group.md)|Payment group details associated with the refund request.|Optional|50.0|

