---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 479273579d010d956afdf54133c719263f5348985f1b9e85bcf2258ff5f2403a
title: ConnectApi.MuteCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-mute-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-mute-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1d304dcb49a5f0c49c5e8a7510e453468bcdac07d14b45b3c59bd52ab29cd1d
products:
  - Salesforce Platform
---

# ConnectApi.MuteCapability

If a feed element has this capability, users can mute it. Muted feed elements are visible in the muted feed, and invisible in all other feeds that respect mute.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`isMutedByMe`|Boolean|Indicates whether the context user muted the feed element.|35.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

