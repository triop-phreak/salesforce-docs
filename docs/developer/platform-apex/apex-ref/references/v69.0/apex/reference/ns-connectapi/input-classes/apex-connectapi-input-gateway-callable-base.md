---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63f7879f23669565ba65dbd594afc76d96a28f75890767534e5ef5390961632c
title: ConnectApi.BaseRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-gateway-callable-base.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-gateway-callable-base.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2cf94d2355c4f21a84029d30a477239565ec163b0a97a19fc57481e48cc8db8
products:
  - Salesforce Platform
---

# ConnectApi.BaseRequest

Base parameters for making a request to the payment gateway.

This class is abstract.

Subclass of [ConnectApi.AuditParamsRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-audit-params.md).

Superclass of:

-   [ConnectApi.AuthorizationRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-authorization.md)
-   [ConnectApi.AuthorizationReversalRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-auth-reversal.md)
-   [ConnectApi.CaptureRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-capture.md)
-   [ConnectApi.PaymentMethodTokenizationRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-payment-method-tokenization.md)
-   [ConnectApi.PostAuthRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-post-auth.md)
-   [ConnectApi.RefundRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-refund.md)
-   [ConnectApi.SaleRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-sale.md)

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalData`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, String>|An optional map of additional parameters to be sent to the payment gateway.|Optional|50.0|
|`idempotencyKey`|String|Idempotency key.|Optional|50.0|

