---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ffcb78cf6d5cb9b1126dfeb045801d95a15cb0d803d7c8adcd80d1bc5bf13d0c
title: ConnectApi.CanvasTemplateAttachment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-canvas-template.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-canvas-template.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8bd4031815ac5f809079b51e99971e159f44e89ea61febe139b1608a201fa03
products:
  - Salesforce Platform
---

# ConnectApi.CanvasTemplateAttachment

Attachments in feed items with type `CanvasPost`.

**important:** This class isn’t available in version 32.0 and later. In version 32.0 and later, [ConnectApi.CanvasCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-canvas-capability.md) is used.

Subclass of [ConnectApi.FeedItemAttachment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-item-attachment.md).

|Property|Type|Description|Available Version|
|--------|----|-----------|-----------------|
|`description`|String|Optional. Description of the canvas app. The maximum length of this field is 500 characters.|29.0–31.0|
|`developerName`|String|Specifies the developer name (API name) of the canvas app.|29.0–31.0|
|`height`|String|Optional. The height of the canvas app in pixels. Default height is 200 pixels.|29.0–31.0|
|`icon`|[`ConnectApi.Icon`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-icon.md)|The canvas app icon.|29.0–31.0|
|`namespacePrefix`|String|Optional. The namespace prefix of the Developer Edition organization in which the canvas app was created.|29.0–31.0|
|`parameters`|String|Optional. Parameters passed to the canvas app in JSON format. Example: `{'isUpdated'='true'}`|29.0–31.0|
|`thumbnailUrl`|String|Optional. A URL to a thumbnail image for the canvas app. Maximum dimensions are 120x120 pixels.|29.0–31.0|
|`title`|String|Specifies the title of the link used to call the canvas app.|29.0–31.0|

