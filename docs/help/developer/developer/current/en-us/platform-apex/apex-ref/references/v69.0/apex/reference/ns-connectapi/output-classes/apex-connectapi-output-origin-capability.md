---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0247f4780978d8ce29063ebd778b83da11f7be233348c7375cd3452702bb318
title: ConnectApi.OriginCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-origin-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-origin-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a2ed6f4f0ba2fa8b2b6c1c1c91c5c7cf8d5e8cd5ed82030364232c032a2b1a5
products:
  - Salesforce Platform
---

# ConnectApi.OriginCapability

If a feed element has this capability, it was created by a feed action.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`actor`|[ConnectApi.UserSummary](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md#connectapiusersummary)|The user who executed the feed action.|33.0|
|`originRecord`|[ConnectApi.Reference](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md#connectapireference)|A reference to the feed element containing the feed action.|33.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

