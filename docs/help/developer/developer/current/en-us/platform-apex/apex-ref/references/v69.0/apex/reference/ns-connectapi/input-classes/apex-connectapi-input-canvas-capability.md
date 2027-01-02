---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5c53a63ca4d8598b0dc8c21b0aa1fbf84a6aae2f881695033ce97fd8c502d39
title: ConnectApi.CanvasCapabilityInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-canvas-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-canvas-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 462962223bf9df4a44ad40bda0570bec1fd1f5497b0db124f2111d683a78eae6
products:
  - Salesforce Platform
---

# ConnectApi.CanvasCapabilityInput

Create or update a canvas app associated with a feed element.

This class is a subclass of [ConnectApi.FeedElementCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feed-element-capability.md#connectapifeedelementcapabilityinput).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`description`|String|A description of the canvas app. The maximum size is 255 characters.|Optional|32.0|
|`developerName`|String|The API name (developer name) of the client app.|Required|32.0|
|`height`|String|The height of the canvas app in pixels.|Optional|32.0|
|`namespacePrefix`|String|A unique namespace prefix for the canvas app.|Optional|32.0|
|`parameters`|String|JSON parameters passed to the canvas app.|Optional|32.0|
|`thumbnailUrl`|String|A thumbnail URL to a preview image. The maximum thumbnail size is 120 pixels by 120 pixels.|Optional|32.0|
|`title`|String|A title for the canvas link.|Required|32.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilitiesInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-feed-element-capabilities.md)

