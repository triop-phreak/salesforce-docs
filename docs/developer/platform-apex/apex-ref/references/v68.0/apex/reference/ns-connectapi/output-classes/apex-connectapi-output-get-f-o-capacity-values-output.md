---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42d7402bc818836a1cbce82d1af62eee67262c6f1a57e1889a52668068bcb088
title: ConnectApi.GetFOCapacityValuesOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-get-f-o-capacity-values-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-get-f-o-capacity-values-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3df06d9ada0720235dbf9c930ab9036a3ba9d4f6fd1d6344f23c6b89cc4a89e9
products:
  - Salesforce Platform
---

# ConnectApi.GetFOCapacityValuesOutputRepresentation

Response to a request for fulfillment order capacity values for one or more locations.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`locations`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​LocationCapacity​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-location-capacity-output.md)>|List of fulfillment order capacity values for one or more locations.|55.0|

