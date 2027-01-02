---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b3d24de630dbc97cd42cf3e581c9d77de46474cb55ed2ae81ce8f37f7f0fe86
title: ConnectApi.LinkAttachment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-link-attachment.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-link-attachment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ead93f5ccae6308e827b4a47e82eca9a3b92599a328b9f374bf1423b7098bc6a
products:
  - Salesforce Platform
---

# ConnectApi.LinkAttachment

Link attached to a feed item.

**important:** This class isn’t available in version 32.0 and later. In version 32.0 and later, [ConnectApi.LinkCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-link-capability.md) is used.

Subclass of [ConnectApi.FeedItemAttachment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-item-attachment.md).

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`title`|String|Title given to the link if available, otherwise, `null`.|28.0–31.0|
|`url`|String|The link URL.|28.0–31.0|

