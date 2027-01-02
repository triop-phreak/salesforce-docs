---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28a10c3f9d05b18f63b4db6c88e6b57a0573395317e7b88413ba16b7c4d2ff7d
title: ConnectApi.PostAuthorizationResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-post-auth-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-post-auth-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 421598629b1843da00aaea7261620cd04da7c597704a078183d834a3352b7c09
products:
  - Salesforce Platform
---

# ConnectApi.PostAuthorizationResponse

Gateway response following a post authorization request.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`error`|[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)|Information about errors that occurred in the payment gateway while evaluating the post authorization request.|54.0|
|`gatewayResponse`|[`ConnectApi.​PostAuth​GatewayResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-post-auth-output.md)|Payment gateway's response to the post authorization request.|54.0|
|`paymentAuthorization`|[`ConnectApi.​Payment​AuthorizationResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-payment-authorization-output.md)|Payment gateway's response to the original payment authorization request.|54.0|
|`paymentGateway​Logs`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​GatewayLog​Response`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-gateway-log-output.md)>|Stores information exchanged between the Salesforce payments platform and external payment gateways. Gateway logs can also record payloads from external payment entities.|54.0|
|`paymentGroup`|[`ConnectApi.​PaymentGroup​Response`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-payment-group.md)|Payment group, consisting of one or more payments, sent to the gateway for the post authorization request.|54.0|
|`paymentMethod`|[`ConnectApi.​PaymentMethod​Response`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-payment-method-output.md)|Payment method used in the post authorization request.|54.0|
|`savedPayment​MethodStatus`|[`ConnectApi.​PostAuthSPMStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisavedpaymentmethodstatus)|Saved payment method status. Valid values are:<ul><li>`AlreadyExists`</li><li>`Created`</li><li>`Updated`</li></ul>|61.0|

