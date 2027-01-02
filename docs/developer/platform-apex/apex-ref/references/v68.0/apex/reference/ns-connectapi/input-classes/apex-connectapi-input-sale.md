---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e29d1de2024faebf5f7315b2189699b0d444dcba4802edf097d087d6ed0975d
title: ConnectApi.SaleRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-sale.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-sale.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf2a7a54985747a51ea6cd8d7de3525cf4b4b31c26c5571b2417e8426b5d1ae8
products:
  - Salesforce Platform
---

# ConnectApi.SaleRequest

Payment sale input consumed by the payment sale service.

Subclass of [ConnectApi.BaseRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-gateway-callable-base.md).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`accountId`|String|Reference to account.|Required|54.0|
|`amount`|Double|The amount of the sale request.|Required|54.0|
|`comments`|String|Optional comment for the sale request.|Optional|54.0|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code associated with the payment output.|Required|54.0|
|`effectiveDate`|Datetime|Date that the sale request takes effect.|Required|54.0|
|`submittedBy​Merchant`|Boolean|Indicates whether the sale request is submitted by the merchant (`true`) or not (`false`). Default value is `false`,|Optional|62.0|
|`paymentGatewayId`|String|The payment gateway that receives the sale request.|Required|54.0|
|`paymentGroup`|[`ConnectApi.Payment​GroupRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-payment-group.md)|Payment group information for the sale request.|Optional|54.0|
|`paymentMethod`|[`ConnectApi.SaleApi​PaymentMethod​Request`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-sale-api-payment-method.md)|Payment method used within the sale request.|Reqiured|54.0|

