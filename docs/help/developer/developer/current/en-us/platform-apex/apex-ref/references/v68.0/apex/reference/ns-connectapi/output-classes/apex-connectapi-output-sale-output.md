---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d2b6d4c9880dc7a857fb9ac0b5d22ec3f1f3b184893f8b741666f09a1db3cad
title: ConnectApi.SaleResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-sale-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-sale-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e043459afb4452cc104d452172f6dc84557ef6e8652204f481eb27150c68bd04
products:
  - Salesforce Platform
---

# ConnectApi.SaleResponse

Payment sale response.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`error`|[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)|Error representation for the payment sale.|54.0|
|`gatewayResponse`|[`ConnectApi.​SaleGatewayResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-sale-gateway-response.md)|Information from the payment gateway following the sale request.|54.0|
|`payment`|[`ConnectApi.​PaymentResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-payment-output.md)|Information about the payment used in the sale request.|54.0|
|`paymentGateway​Logs`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​GatewayLogResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-gateway-log-output.md)>|Collection of responses from the gateway following the sale request.|54.0|
|`paymentGroup`|[`ConnectApi.​PaymentGroupResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-payment-group.md)|Payment group used in the sale request.|54.0|
|`paymentMethod`|[`ConnectApi.​PaymentMethodResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-payment-method-output.md)|Payment method used in the sale request.|54.0|

