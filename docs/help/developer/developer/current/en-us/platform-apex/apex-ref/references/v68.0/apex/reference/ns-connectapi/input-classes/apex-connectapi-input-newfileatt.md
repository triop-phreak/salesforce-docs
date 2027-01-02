---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db06315c7c81e9ebfd269219729ff821160db313cbc9484d60de99dc3fd2448f
title: ConnectApi.NewFileAttachmentInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-newfileatt.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-newfileatt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e07cf72b9a8c238f6095dec26d0555c11659ebad74773138612b22f76346b244
products:
  - Salesforce Platform
---

# ConnectApi.NewFileAttachmentInput

Attach a new file to a feed item.

**important:** This class isn’t available in version 32.0 and later. In version 32.0 and later, use [ConnectApi.ContentCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-content-capability.md).

The actual binary file, that is the attachment, is provided as part of the [BinaryInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-binary.md) in the method that takes this attachment input, such as `postFeedItem` or `postComment`.

Subclass of [ConnectApi.FeedItemAttachmentInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feeditematt.md).

|Property|Type|Description|Available Version|
|--------|----|-----------|-----------------|
|`description`|String|Description of the file to be uploaded.|28.0–31.0|
|`title`|String|The title of the file. This value is required and is also used as the file name. For example, if the title is My Title, and the file is a .txt file, the file name is My Title.txt.|28.0–31.0|

