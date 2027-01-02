---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 963b91a2fbc3454108465c4d4a993258c4caae247194c0f353f1330f4bd97515
title: ConnectApi.EnhancedLinkCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-enhanced-link-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-enhanced-link-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bf4253f5d1d22653b7785f20516ddce80e3945a0ca2785314ecbac11429d3bd
products:
  - Salesforce Platform
---

# ConnectApi.EnhancedLinkCapability

If a feed element has this capability, it has a link that may contain supplemental information like an icon, a title, and a description.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`description`|String|A description with a 500 character limit.|32.0|
|`icon`|[`ConnectApi.Icon`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-icon.md#connectapiicon)|A icon.|32.0|
|`linkRecordId`|String|A ID associated with the link if the link URL refers to a Salesforce record.|32.0|
|`linkUrl`|String|A link URL to a detail page if available content can’t display inline.|32.0|
|`title`|String|A title to a detail page.|32.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

