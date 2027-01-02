---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce6972aebf32b318bee357d599415f2add55db2bf3357712aa21758d4211633d
title: ConnectApi.InlineImageSegment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-inline-image-message-segment.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-inline-image-message-segment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dbf348baa81dc36f1e1962b1f618e2b253c6f756f8b381bd5d53da6b36842851
products:
  - Salesforce Platform
---

# ConnectApi.InlineImageSegment

An inline image in the feed body.

Subclass of [ConnectApi.MessageSegment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-msg-seg.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`altText`|String|Alt text for the inline image.|35.0|
|`contentSize`|Integer|Size of the file in bytes.|35.0|
|`fileExtension`|String|Extension of the file, such as gif.|37.0|
|`thumbnails`|[`ConnectApi.File​PreviewCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-file-preview-collection.md#connectapifilepreviewcollection)|Information about the available thumbnails for the image.|35.0|
|`url`|String|URL to the latest version of the inline image.|35.0|

