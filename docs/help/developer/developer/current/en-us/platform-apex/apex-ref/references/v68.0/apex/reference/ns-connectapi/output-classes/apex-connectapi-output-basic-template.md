---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 598eb766d60da742ae3560dc464628629614422c9c5c440a47fac1bfa4fd29ad
title: ConnectApi.BasicTemplateAttachment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-basic-template.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-basic-template.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b458f8ae8744a8bac6410563896ac552f1f72393c369c3a3bcc41f30fc985fa
products:
  - Salesforce Platform
---

# ConnectApi.BasicTemplateAttachment

Attachments in feed items with type `BasicTemplate`.

**important:** This class isn’t available in version 32.0 and later. In version 32.0 and later, [ConnectApi.EnhancedLinkCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-enhanced-link-capability.md#connectapienhancedlinkcapability) is used.

Subclass of [ConnectApi.FeedItemAttachment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-item-attachment.md).

|Property|Type|Description|Available Version|
|--------|----|-----------|-----------------|
|`description`|String|An optional description with a 500 character limit.|28.0–31.0|
|`icon`|[`ConnectApi.Icon`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-icon.md)|An optional icon.|28.0–31.0|
|`linkRecordId`|String|If `linkURL` refers to a Salesforce record, `linkRecordId` contains the ID of the record.|28.0–31.0|
|`linkUrl`|String|An optional URL to a detail page if there is more content that can’t be displayed inline. Do not specify `linkUrl` unless you specify a `title`.|28.0–31.0|
|`title`|String|An optional title to the detail page. If `linkUrl` is specified, the title links to `linkUrl`.|28.0–31.0|

