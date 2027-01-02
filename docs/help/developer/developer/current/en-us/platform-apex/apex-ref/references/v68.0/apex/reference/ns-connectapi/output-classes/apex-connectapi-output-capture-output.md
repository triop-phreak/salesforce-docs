---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0f09138e0d6c394c64b9886dbac4260150310a982244aa6fa10fb534f3911c8
title: ConnectApi.CaptureResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-capture-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-capture-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f7a17baf4bc8af1ada7713f1af2b46136822f49933c7565873ad7b77f897791
products:
  - Salesforce Platform
---

# ConnectApi.CaptureResponse

Capture output.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`error`|[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)|Error response representation for an authorization capture.|50.0|
|`gatewayResponse`|[`ConnectApi.​CaptureGatewayResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-capture-gateway-response.md)|Gateway log response containing details about gateway logs created during the process of the capture request.|50.0|
|`payment`|[`ConnectApi.​PaymentResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-payment-output.md)|Payment response object for the capture request. Contains the information related to a payment object created during request processing.|50.0|
|`paymentGatewayLogs`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​GatewayLogResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-gateway-log-output.md)>|Gateway log collection for an authorization capture.|50.0|
|`paymentGroup`|[`ConnectApi.​PaymentGroupResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-payment-group.md)|Payment group associated with the capture request.|50.0|

