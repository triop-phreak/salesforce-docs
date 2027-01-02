---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 722f12d4a68e073c037a2561ede753535c926be2e6f7e8085c9fa97aa8b9417e
title: ConnectApi.CardPaymentMethodOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-card-payment-method.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-card-payment-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3692899711abea387a8ac1f71c34371c35284572da37dfd5fcb3028a40c82cc8
products:
  - Salesforce Platform
---

# ConnectApi.CardPaymentMethodOutput

Card payment method details output.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`accountId`|String|Salesforce Payments account to which this payment method is linked.|56.0|
|`autoPay`|Boolean|Indicates whether a token for recurring payments is being requested (`true`) or not (`false`). The token lets the payment method be used for recurring payments.|56.0|
|`cardBin`|String|Bank Identification Number (BIN). The BIN is the first 4-6 numbers on a payment card that identifies the card issuer.|56.0|
|`cardCategory`|[ConnectApi.​CardCategory](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicardcategory)|<ul><li>`CreditCard`</li><li>`DebitCard`</li></ul>|56.0|
|`cardHolderFirstName`|String|First name of the card holder|56.0|
|`cardHolderLastName`|String|Last name of the card holder|56.0|
|`cardHolderName`|String|Full name of card holder|56.0|
|`cardLastFour`|String|Last four digits on a card.|56.0|
|`cardType`|[ConnectApi.​CardType](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicardtype)|Credit card issuer.<ul><li>`AmericanExpress`</li><li>`DinersClub`</li><li>`JCB`</li><li>`Maestro`</li><li>`MasterCard`</li><li>`Visa`</li></ul>|56.0|
|`comments`|String|Details about a record added by a user. Maximum of 1,000 characters.|56.0|
|`displayCardNumber`|String|Card displayed number|56.0|
|`email`|String|Email address of the card holder.|56.0|
|`expiryMonth`|Integer|Card expiration month|56.0|
|`expiryYear`|Integer|Card expiration year|56.0|
|`nickName`|String|Optional card nickname|56.0|
|`startMonth`|Integer|Month when card becomes active|56.0|
|`startYear`|Integer|Year when card becomes active|56.0|

