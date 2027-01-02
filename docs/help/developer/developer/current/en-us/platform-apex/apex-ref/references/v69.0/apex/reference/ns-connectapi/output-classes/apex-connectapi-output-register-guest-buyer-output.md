---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93d0d575faa112d5b1b819de6674cb83eb67a3e25a76f5a5a395be263a7af29c
title: ConnectApi.RegisterGuestBuyerOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-register-guest-buyer-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-register-guest-buyer-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c22499e4568adf7a68a107c919c5df70ed50fd88359330df66acb36d537dd53d
products:
  - Salesforce Platform
---

# ConnectApi.RegisterGuestBuyerOutputRepresentation

Indicates success or failure of a register guest buyer action.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)>|Any errors that were returned.|48.0|
|`success`|Boolean|Indicates whether the transaction was successful.|48.0|

