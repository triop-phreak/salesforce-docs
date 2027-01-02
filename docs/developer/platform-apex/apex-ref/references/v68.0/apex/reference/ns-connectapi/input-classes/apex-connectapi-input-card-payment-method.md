---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c92cca82d3426866222a6f5ea7d51e221e386f3f511a4716aaed7bd0c5508b3
title: ConnectApi.CardPaymentMethodRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-card-payment-method.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-card-payment-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ffca00cf82a1a278449e8f9baa36c23d40c27b8f0243aac21016045add8e090
products:
  - Salesforce Platform
---

# ConnectApi.CardPaymentMethodRequest

Card payment method input representation.

Subclass of [ConnectApi.BasePaymentMethodRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-base-payment-method.md).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`accountId`|String|Salesforce Payments account to which this payment method is linked.|Required|51.0|
|`autoPay`|Boolean|Indicates whether a token for recurring payments is being requested (`true`) or not (`false`). The token lets the payment method be used for recurring payments.|Optional|55.0|
|`cardCategory`|[`ConnectApi.​CardCategory`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicardcategory)|Card processing type. Valid values are:<ul><li>`CreditCard`</li><li>`DebitCard`</li></ul>|Required|51.0|
|`cardHolder​FirstName`|String|First name of the card holder.|Required|51.0|
|`cardHolder​LastName`|String|Last name of the card holder.|Required|51.0|
|`cardHolderName`|String|Full name of the card holder.|Required|51.0|
|`cardNumber`|String|Card number.|Required|51.0|
|`cardType`|String|Card network type. Valid values are:<ul><li>`AmericanExpress`</li><li>`DinersClub`</li><li>`JCB`</li><li>`MasterCard`</li><li>`Maestro`</li><li>`Visa`</li></ul>|Required|51.0|
|`comments`|String|Optional comments for the card payment method.|Optional|51.0|
|`cvv`|String|Card Verification Value.|Optional|51.0|
|`email`|String|Email address of the card holder.|Required|51.0|
|`expiryMonth`|Integer|Card expiration month.|Required|51.0|
|`expiryYear`|Integer|Card expiration year.|Required|51.0|
|`nickName`|String|Optional nickname for the card.|Optional|51.0|
|`startMonth`|Integer|Month the card becomes active.|Optional|51.0|
|`startYear`|Integer|Year the card becomes active.|Optional|51.0|

