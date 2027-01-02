---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6db96b8a676a0323bf9681aebd883e20e596591e0a94b747c6e4b997ecb650f2
title: ConnectApi.BannerCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-banner-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-banner-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a6d94ecb87f3b81495ca4a6a509cba5519bec66152126a3a70a8aa9071bcf88
products:
  - Salesforce Platform
---

# ConnectApi.BannerCapability

If a feed element has this capability, it has a banner motif and style.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`motif`|[`ConnectApi.Motif`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-motif.md)|A banner motif.|31.0|
|`style`|[`ConnectApi.BannerStyle`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapibannerstyle)|Decorates a feed item with a color and set of icons. Possible value:<ul><li>`Announcement`—An announcement displays in a designated location in the Salesforce UI until 11:59 p.m. on its expiration date, unless it’s deleted or replaced by another announcement.</li></ul>|31.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

