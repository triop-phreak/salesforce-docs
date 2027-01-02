---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f6488b6958805eba65c1a0822f379c0501a28c6400bc3b78075485e68edc917
title: ConnectApi.LinkAttachmentInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-linkattach.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-linkattach.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df31f1d55e304168ac6b1af0e3386c86b518b9a6ed937a0730cd75a0ee64ce15
products:
  - Salesforce Platform
---

# ConnectApi.LinkAttachmentInput

Add links to a feed item.

**important:** This class isn’t available in version 32.0 and later. In version 32.0 and later, use [ConnectApi.LinkCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-link-capability.md).

Subclass of [ConnectApi.FeedItemAttachmentInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feeditematt.md).

|Property|Type|Description|Available Version|
|--------|----|-----------|-----------------|
|`url`|String|URL to be used for the link|28.0–31.0|
|`urlName`|String|Title of the link|28.0–31.0|

