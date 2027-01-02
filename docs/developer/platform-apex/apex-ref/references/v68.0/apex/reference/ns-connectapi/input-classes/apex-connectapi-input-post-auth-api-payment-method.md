---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63fe1dda8ae2b1901e4764d1b400da07df2a83829044ab986d412d049e884c03
title: ConnectApi.PostAuthApiPaymentMethodRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-post-auth-api-payment-method.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-post-auth-api-payment-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7e4c071868c15b014210e25ff7d3833eb9058b54a7c1b956c99db8120486f01
products:
  - Salesforce Platform
---

# ConnectApi.PostAuthApiPaymentMethodRequest

Payment method input for post authorization.

Subclass of [ConnectApi.BaseApiPaymentMethodRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-base-api-payment-method.md).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`alternativePaymentMethod`|[`ConnectApi.​AlternativePayment​Method`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-alternative-payment-method.md)|Alternative payment method.|Required|54.0|
|`cardPaymentMethod`|[`ConnectApi.​CardPayment​MethodRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-card-payment-method.md)|Card payment method.|Required|54.0|

