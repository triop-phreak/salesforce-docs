---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3acb992ef645d38354f0b5c0775f26821caa96731ed77a0cbf7cf37e70cafa98
title: ConnectApi.CanvasCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-canvas-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-canvas-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73ca2eba03e4ff3e02dfa7b3b4db618dfe73c368937db42f78c15620d4f637b1
products:
  - Salesforce Platform
---

# ConnectApi.CanvasCapability

If a feed element has this capability, it renders a canvas app.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`description`|String|A description of the canvas app. The maximum size is 255 characters.|32.0|
|`developerName`|String|The API name (developer name) of the client app.|32.0|
|`height`|String|The height of the canvas app in pixels.|32.0|
|`icon`|[`ConnectApi.Icon`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-icon.md#connectapiicon)|The icon for the canvas app.|32.0|
|`namespacePrefix`|String|A unique namespace prefix for the canvas app.|32.0|
|`parameters`|String|JSON parameters passed to the canvas app.|32.0|
|`thumbnailUrl`|String|A thumbnail URL to a preview image. The maximum thumbnail size is 120 pixels by 120 pixels.|32.0|
|`title`|String|A title for the canvas link.|32.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

