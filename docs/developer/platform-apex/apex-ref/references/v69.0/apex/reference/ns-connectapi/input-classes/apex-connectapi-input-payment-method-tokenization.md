---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 260fc77690051d8fe32b1b26063c98cef149ec5bea5504536691daa048bf0006
title: ConnectApi.PaymentMethodTokenizationRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-payment-method-tokenization.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-payment-method-tokenization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68ed8d1afdd561aacc95615fb7fbad37eac71a456b58131f8e752ac8afd3aa27
products:
  - Salesforce Platform
---

# ConnectApi.PaymentMethodTokenizationRequest

Payment method tokenization input consumed by the payment tokenization service.

Subclass of [ConnectApi.BaseRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-gateway-callable-base.md).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`address`|[`ConnectApi.​AddressRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-address.md)|Address of the payment method.|Required|52.0|
|`bankPayment​Method`|[ConnectApi.​BankPayment​MethodRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-bank-payment-method.md)|Object representation of the bank payment method.|Required, if `cardPaymentMethod` isn't provided.|65.0|
|`cardPayment​Method`|[`ConnectApi.​CardPayment​MethodRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-card-payment-method.md)|Object representation of the card payment method.|Required, if `bankPaymentMethod` isn't provided.|52.0|
|`paymentGatewayId`|String|ID of the card payment method's payment gateway.|Required|52.0|
|`savedByMerchant`|Boolean|Indicates whether the payment method tokenization is configured to be saved by merchant (`true`) or not (`false`). Default value is `false`.|Optional|62.0|

