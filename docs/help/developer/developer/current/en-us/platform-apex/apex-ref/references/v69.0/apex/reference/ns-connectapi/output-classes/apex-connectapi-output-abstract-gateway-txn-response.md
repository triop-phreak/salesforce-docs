---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 077fe980fda12ab8377090bcd125656bb67a2606e69bd79b7aa886657396c689
title: ConnectApi.AbstractGatewayResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-abstract-gateway-txn-response.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-gateway-txn-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 677e81baf9a0059f063b0ab94392f7cdb479f5b760a71af9c0ff7140761319d5
products:
  - Salesforce Platform
---

# ConnectApi.AbstractGatewayResponse

Payment gateway response fields used in sale, authorization, and capture services.

This class is abstract.

Subclass of [ConnectApi.AbstractGatewayCommonResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-gateway-response.md).

Super class of:

-   [ConnectApi.AuthReversalGatewayResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-auth-reversal-gateway-response.md)
-   [ConnectApi.AuthorizationGatewayResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-authorization-gateway-response.md)
-   [ConnectApi.AuthorizationReversalResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-auth-reversal-output.md)
-   [ConnectApi.CaptureGatewayResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-capture-gateway-response.md)
-   [ConnectApi.PaymentMethodTokenizationGatewayResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-payment-method-tokenization-gateway-response.md)
-   [ConnectApi.PostAuthGatewayResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-post-auth-gateway-response.md)
-   [ConnectApi.RefundGatewayResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-refund-gateway-response.md)
-   [ConnectApi.SaleGatewayResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-sale-gateway-response.md)

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`gatewayReferenceDetails`|String|Provides information about the gateway communication.|50.0|
|`gatewayReferenceNumber`|String|Unique transaction ID created by the payment gateway.|50.0|

