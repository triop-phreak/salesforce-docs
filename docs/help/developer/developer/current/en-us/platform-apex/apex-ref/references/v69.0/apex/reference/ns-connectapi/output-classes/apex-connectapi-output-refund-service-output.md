---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9dda6b62c49dff5010a32796354d21ec691d55dbe416e547b35019108a4e2e61
title: ConnectApi.ReferencedRefundResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-refund-service-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-refund-service-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8f44a2b34af6fcb64617e1d486b5a428122d25a25179ca0828fefd679bd2c0c
products:
  - Salesforce Platform
---

# ConnectApi.ReferencedRefundResponse

Refund comprehensive output.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`error`|[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)|Error response representation for the refund.|50.0|
|`gatewayResponse`|[`ConnectApi.​RefundGatewayResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-refund-gateway-response.md)|Gateway response received for the processed refund request.|50.0|
|`paymentGatewayLogs`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​GatewayLogResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-gateway-log-output.md)>|Gateway log collection representation for the refund.|50.0|
|`paymentGroup`|[`ConnectApi.​PaymentGroupResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-payment-group.md)|Payment group associated with the refund.|50.0|
|`refund`|[`ConnectApi.​RefundResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-refund-output.md)|Refund response representation.|50.0|

