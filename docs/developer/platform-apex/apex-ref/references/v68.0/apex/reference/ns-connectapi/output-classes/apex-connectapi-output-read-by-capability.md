---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31b2e23dc62621f64a3e3bae3b4086f46c3d0104f7eecf9303d121743d449dfb
title: ConnectApi.ReadByCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-read-by-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-read-by-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a783a85c1ab625b2c305f7aa0f18252e88a09ca27d36773f9706daa7d1e2f64d
products:
  - Salesforce Platform
---

# ConnectApi.ReadByCapability

If a feed element has this capability, the context user can mark it as read.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`isReadByMe`|Boolean|Specifies whether the feed element has been read (`true`) or not (`false`) by the context user.|40.0|
|`lastReadDateByMe`|Datetime|Last date when the feed element was marked read for the context user in ISO 8601 format. Otherwise, `null`.|40.0|
|`page`|[`ConnectApi.​ReadByPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-read-by-collection.md#connectapireadbypage)|First page of information about who read the feed element and when.|40.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

