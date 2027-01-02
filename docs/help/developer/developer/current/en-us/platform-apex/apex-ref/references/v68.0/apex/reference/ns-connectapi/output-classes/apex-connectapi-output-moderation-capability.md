---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd90c01abc5bd4ace88caad38b7364758060d0f259edc06410d036a70d68de63
title: ConnectApi.ModerationCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-moderation-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-moderation-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af58c8ec9c59260a106275924a9998484c648e895d8299e259ee31b545ac527d
products:
  - Salesforce Platform
---

# ConnectApi.ModerationCapability

If a feed element has this capability, users in an Experience Cloud site can flag it for moderation.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`moderationFlags`|[`ConnectApi.​ModerationFlags`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-moderationflags.md)|The moderation flags for this feed element. Moderators can view and take action on flagged items.|31.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

