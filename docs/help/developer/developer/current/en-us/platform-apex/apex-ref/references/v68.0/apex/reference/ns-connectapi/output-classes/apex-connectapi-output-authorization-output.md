---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6afe668e8364c5c22817ee2878a2d02987f6f2f49fe2a134e0fd6ef5b9ebe007
title: ConnectApi.AuthorizationResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-authorization-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-authorization-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e87a0f6ff9ef855a8306d4ffd0277cea49ffb02468b200339106cc72e1f037a
products:
  - Salesforce Platform
---

# ConnectApi.AuthorizationResponse

Payment Authorization output representation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`error`|[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)|Error representation for the payment authorization.|51.0|
|`gatewayResponse`|[`ConnectApi.​AuthorizationGateway​Response`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-authorization-gateway-response.md)|Gateway response representation for the payment authorization.|51.0|
|`isMultiCapture​Supported`|Boolean|Indicates whether the authorization status from a payment gateway, such as Stripe, supports multiple captures (`true`) or not (`false`).|64.0|
|`payment​Authorization`|[`ConnectApi.​Payment​AuthorizationResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-payment-authorization-output.md)|Payment authorization representation.|51.0|
|`paymentGateway​Logs`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​GatewayLog​Response`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-gateway-log-output.md)>|Gateway log list representation for the payment authorization.|51.0|
|`paymentGroup`|[`ConnectApi.​PaymentGroup​Response`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-payment-group.md)|Payment group representation for the payment authorization.|51.0|
|`paymentMethod`|[`ConnectApi.​Payment​MethodResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-payment-method-output.md)|Payment method representation for the payment authorization.|51.0|

