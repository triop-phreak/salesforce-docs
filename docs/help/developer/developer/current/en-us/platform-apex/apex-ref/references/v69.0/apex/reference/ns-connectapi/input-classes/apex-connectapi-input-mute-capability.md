---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cc4288cc7fa20cfbe4040c8e7bc3d64b39d2c0835eb7cc21ded3f510ca9c524
title: ConnectApi.MuteCapabilityInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-mute-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-mute-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b86ebe8ec4132450c64fcd6ceb6677896a87a44d2f2853ea53caba53d7fe9b2f
products:
  - Salesforce Platform
---

# ConnectApi.MuteCapabilityInput

Mute or unmute a feed element.

This class is a subclass of [ConnectApi.FeedElementCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feed-element-capability.md#connectapifeedelementcapabilityinput).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`isMutedByMe`|Boolean|Indicates whether the feed element is muted for the context user. Default value is `false`.|Required|35.0|

**See Also**  


-   [setIsMutedByMe(communityId, feedElementId, isMutedByMe)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#setismutedbymecommunityid-feedelementid-ismutedbyme)

