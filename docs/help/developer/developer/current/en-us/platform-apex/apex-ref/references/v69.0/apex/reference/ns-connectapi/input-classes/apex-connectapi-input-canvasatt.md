---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dfb8c4f915f806875d3e9bc84ca10b372c44e773662c3fcdc15e9c53b383a0b2
title: ConnectApi.CanvasAttachmentInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-canvasatt.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-canvasatt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c021f76df4f1c031896fc5078bd034ec48f8c28f57ba21aad595bc2adff2e6f
products:
  - Salesforce Platform
---

# ConnectApi.CanvasAttachmentInput

Used to attach a canvas app to a feed item.

**important:** This class isn’t available in version 32.0 and later. In version 32.0 and later, use [ConnectApi.CanvasCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-canvas-capability.md).

Subclass of [Connectapi.FeedItemAttachmentInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feeditematt.md).

|Property|Type|Description|Available Version|
|--------|----|-----------|-----------------|
|`description`|String|Optional. The description of the canvas app.|29.0–31.0|
|`developerName`|String|The developer name (API name) of the canvas app|29.0–31.0|
|`height`|String|Optional. The height of the canvas app in pixels. Default height is 200 pixels.|29.0–31.0|
|`namespacePrefix`|String|Optional. The namespace prefix of the Developer Edition organization in which the canvas app was created.|29.0–31.0|
|`parameters`|String|Optional. Parameters passed to the canvas app in JSON format. Example: `{'isUpdated'='true'}`|29.0–31.0|
|`thumbnailUrl`|String|Optional. A URL to a thumbnail image for the canvas app. Maximum dimensions are 120x120 pixels.|29.0–31.0|
|`title`|String|The title of the link used to call the canvas app.|29.0–31.0|

