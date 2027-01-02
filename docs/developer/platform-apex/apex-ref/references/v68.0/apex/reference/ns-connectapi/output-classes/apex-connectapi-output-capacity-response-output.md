---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6e528e43a37ebbd2e4bccabe85d43eac76c4763b56d3cc537c3360f7eea0ac9
title: ConnectApi.CapacityResponseOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-capacity-response-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-capacity-response-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f9fcea9e9165bc6e9b6cd2fed56ba58741a98e3bcff0c2465595bf8a9c9f917
products:
  - Salesforce Platform
---

# ConnectApi.CapacityResponseOutputRepresentation

Response to a request related to a location’s fulfillment capacity.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`actionRequestId`|String|Unique string that identifies the original capacity request.|55.0|
|`error`|[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)|Error returned by the request, if any.|55.0|
|`success`|Boolean|Indicates whether the request was successful.|55.0|

