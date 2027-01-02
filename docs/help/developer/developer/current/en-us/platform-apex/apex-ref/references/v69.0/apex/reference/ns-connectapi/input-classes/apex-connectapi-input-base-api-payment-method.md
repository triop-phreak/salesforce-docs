---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c3cd5a3227c04ddf09c038412940446464747adaca407592ab8dae867443b9e
title: ConnectApi.BaseApiPaymentMethodRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-base-api-payment-method.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-base-api-payment-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 947717be3200e677d0bf668d47087fd97cdd666d0296c02f528f3ab64560117e
products:
  - Salesforce Platform
---

# ConnectApi.BaseApiPaymentMethodRequest

Payment method API input representation.

This class is abstract.

Superclass of:

-   [ConnectApi.AuthApiPaymentMethodRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-auth-api-payment-method.md)
-   [ConnectApi.PostAuthApiPaymentMethodRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-post-auth-api-payment-method.md)
-   [ConnectApi.SaleApiPaymentMethodRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-sale-api-payment-method.md)

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`address`|[`ConnectApi.​AddressRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-address.md)|Payment method address.|Required|51.0|
|`id`|String|Payment method record ID. Used in payment transactions.|Required|51.0|
|`saveForFuture`|Boolean|Shows whether Salesforce saves the payment method for future use.|Required|51.0|

