---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6646e0424eaf8b1110630afd9780e78669598fb3a1a886d4f7964fba5c7b199
title: ConnectApi.PaymentMethodTokenizationResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-payment-method-tokenization-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-payment-method-tokenization-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63d4aaa5dc75147deda83be1c6a7249dec98b2b3a5ee725e6e90e82a75119a78
products:
  - Salesforce Platform
---

# ConnectApi.PaymentMethodTokenizationResponse

Payment method tokenization output representation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`error`|[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)|Error representation for the payment method tokenization process. Sent only if the tokenization process encounters an error in the gateway.|52.0|
|`gatewayResponse`|[`ConnectApi.​PaymentMethodTokenization​GatewayResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-payment-method-tokenization-gateway-response.md)|Response containing the tokenized payment method value from the payment gateway.|52.0|
|`paymentGatewayLogs`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​GatewayLogResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-gateway-log-output.md)>|Logs showing more details about the tokenization process that occurred in the gateway.|52.0|
|`paymentMethod`|[`ConnectApi.PaymentMethod​Response`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-payment-method-output.md)|Object representation of the payment method object that was tokenized.|52.0|

