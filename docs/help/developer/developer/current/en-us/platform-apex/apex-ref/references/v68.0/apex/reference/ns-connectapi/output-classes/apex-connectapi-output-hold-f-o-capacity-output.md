---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c03d0d036d4435bd82c3d9716c674a0d62c219273ac6da535eb2c53960ba581
title: ConnectApi.HoldFOCapacityOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-hold-f-o-capacity-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-hold-f-o-capacity-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5af4cf5e5163d31ca519cb2ab9833a0c1d4801f7c761546f7b762dba34e47e4c
products:
  - Salesforce Platform
---

# ConnectApi.HoldFOCapacityOutputRepresentation

Response to a request to hold fulfillment order capacity at one or more locations. Can correspond to one action call.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`holdFOCapacity​Responses`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​HoldFOCapacity​ResponseOutput​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-hold-f-o-capacity-response-output.md)>|List of responses to the requests to hold fulfillment order capacity at one or more locations.|55.0|

