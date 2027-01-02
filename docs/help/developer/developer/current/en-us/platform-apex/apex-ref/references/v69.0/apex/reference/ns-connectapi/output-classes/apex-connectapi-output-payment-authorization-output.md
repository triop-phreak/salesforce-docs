---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8a316a1473bc080a5a86df837b4d5840001179a4e61f6d28a694618b8d99c83
title: ConnectApi.PaymentAuthorizationResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-payment-authorization-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-payment-authorization-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ff73b0e6571fdc619ab24a67f327c6f889a5ed413f437f6ca61bb6ff6d08265
products:
  - Salesforce Platform
---

# ConnectApi.PaymentAuthorizationResponse

Payment authorization output representation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`accountId`|String|Salesforce account for the payment authorization.|51.0|
|`amount`|Double|Amount that the gateway authorized for the payment transaction.|51.0|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code associated with the payment group record.|51.0|
|`effectiveDate`|Datetime|Date that the authorization becomes effective.|51.0|
|`expirationDate`|Datetime|Date that the authorization expires.|51.0|
|`id`|String|ID of the payment authorization record.|51.0|
|`paymentAuthorizationNumber`|String|System-defined number for the payment authorization record.|51.0|
|`requestDate`|Datetime|Date that the authorization occurred.|51.0|
|`status`|String|Status of the payment authorization as returned by the gateway.|51.0|

