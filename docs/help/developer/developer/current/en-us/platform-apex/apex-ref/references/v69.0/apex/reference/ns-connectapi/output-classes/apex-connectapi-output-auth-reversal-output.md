---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46f65fff807e4469cf50a320fd0a06a4a6bb0889196791777a1b3a0e3d7b8010
title: ConnectApi.AuthorizationReversalResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-auth-reversal-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-auth-reversal-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98b7bf162529e1d151d1a693426ba965189541ef6020d1dd4fbd788a8fad6eb7
products:
  - Salesforce Platform
---

# ConnectApi.AuthorizationReversalResponse

Authorization Reversal output representation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`error`|[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)|Error response representation for the authorization reversal.|51.0|
|`gatewayResponse`|[`ConnectApi.​AuthReversal​GatewayResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-auth-reversal-gateway-response.md)|Gateway response representation for authorization reversal.|51.0|
|`paymentAuthAdjustment`|[`ConnectApi.​PaymentAuth​AdjustmentResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-auth-adjustment-output.md)|Payment authorization adjustment response representation for the authorization reversal.|51.0|
|`paymentGatewayLogs`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​GatewayLogResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-gateway-log-output.md)>|Gateway log collection representation for the authorization reversal.|51.0|

