---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43e4733531760097e2765431605d45f9cb54052623c26b5cceadc18009cc7ea4
title: ConnectApi.PaymentResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-payment-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-payment-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d0ef4803091080b3d5a4505ce4db6d831e053f5893ccc280d0148fe05c2f0ab
products:
  - Salesforce Platform
---

# ConnectApi.PaymentResponse

Payment output.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`accountId`|String|ID of the account related the payment record.|50.0|
|`amount`|Double|Total amount of the payment transaction performed in the payment request.|50.0|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code associated with the payment output.|50.0|
|`effectiveDate`|Datetime|Date that the payment becomes effective.|50.0|
|`id`|String|ID of the payment record.|50.0|
|`paymentNumber`|String|Number of the payment record created as a result of the request processing.|50.0|
|`requestDate`|Datetime|Date when the payment transaction occurred.|50.0|
|`status`|String|Status of the new payment record. Can be DRAFT, PROCESSED or CANCELLED.|50.0|

