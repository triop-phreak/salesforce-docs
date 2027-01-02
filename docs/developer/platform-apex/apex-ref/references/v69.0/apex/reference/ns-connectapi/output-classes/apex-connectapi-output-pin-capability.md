---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c176491e9e465a7766596a073dac7d2ded0175238157af15e98fd5c9721f0595
title: ConnectApi.PinCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-pin-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-pin-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b15bc567d1c4c37017984fda7f0da56e6a7a64cbd56ee486f51e2da652928dc
products:
  - Salesforce Platform
---

# ConnectApi.PinCapability

If a feed element has this capability, users who have permission can pin it to a feed.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`isPinnableByMe`|Boolean|Specifies whether the context user can pin or unpin the entity to the feed (`true`) or not (`false`).|41.0|
|`isPinned`|Boolean|Specifies whether the entity is pinned (`true`) or not pinned (`false`) to the feed.|41.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

