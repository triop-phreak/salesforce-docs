---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9628235f355e5c9c7db33cb972071673d1954de757e3b235987e555500cf88c5
title: ConnectApi.AuthorizationRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-authorization.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-authorization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a75bafe137b77edfdd4ff42459dc9bc2d55a32aa29472221be1378c0b36fdf1
products:
  - Salesforce Platform
---

# ConnectApi.AuthorizationRequest

Payment Authorization input consumed by the Payment Authorization service.

Subclass of [ConnectApi.BaseRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-gateway-callable-base.md).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`accountId`|String|Salesforce account that contains the payment transaction being authorized.|Required|51.0|
|`amount`|Double|Authorization amount.|Required|51.0|
|`comments`|String|Optional comments for the payment authorization.|Optional|51.0|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code associated with the payment group record.|Required|51.0|
|`effectiveDate`|Datetime|Date that the authorization will be applied to the transaction.|Required|51.0|
|`paymentGatewayId`|String|Payment gateway that processes the authorization.|Required|51.0|
|`paymentGroup`|[`ConnectApi.​PaymentGroup​Request`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-payment-group.md)|Payment group for the authorization. The payload must reference either a `paymentGroup` or a `paymentGroupId`, but not both.|Optional|51.0|
|`paymentMethod`|[`ConnectApi.​AuthApiPayment​MethodRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-auth-api-payment-method.md)|Payment method used in the payment gateway for the authorization transaction.|Required|51.0|

