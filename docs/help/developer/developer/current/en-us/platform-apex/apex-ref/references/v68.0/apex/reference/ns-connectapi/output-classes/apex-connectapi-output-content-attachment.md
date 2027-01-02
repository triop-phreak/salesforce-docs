---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9563bd75dfe9f0137a353d96bee7cd3ec3229ee51784435d4027d7a632191e4b
title: ConnectApi.ContentAttachment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-content-attachment.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-content-attachment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5225aa4fb74ea01c9e09fb622540e6157e38ba538e8bc70e319d196a1451a199
products:
  - Salesforce Platform
---

# ConnectApi.ContentAttachment

Attachments in feed items with the type `ContentPost`.

**important:** This class isn’t available in version 32.0 and later. In version 32.0 and later, [ConnectApi.ContentCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-content-capability.md) is used.

Subclass of [ConnectApi.FeedItemAttachment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-item-attachment.md).

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`checkSum`|String|MD5 checksum for the file.|28.0–31.0|
|`contentUrl`|String|URL for link files and Google Docs; otherwise the value is `null`.|31.0–31.0|
|`description`|String|Description of the attachment.|28.0–31.0|
|`downloadUrl`|String|File’s URL. This value is `null` if the content is a link or a Google Doc.|28.0–31.0|
|`fileExtension`|String|File’s extension.|28.0–31.0|
|`fileSize`|String|Size of the file in bytes. If size cannot be determined, returns `unknown`.|28.0–31.0|
|`fileType`|String|Type of file.|28.0–31.0|
|`hasImagePreview`|Boolean|`true` if the file has a preview image available, otherwise ,`false`.|28.0–29.0|
|`hasPdfPreview`|Boolean|`true` if the file has a PDF preview available, otherwise, `false`.|28.0–31.0|
|`id`|String|Content’s 18-character ID.|28.0–31.0|
|`isInMyFileSync`|Boolean|`true` if the file is synced with Salesforce Files Sync; `false` otherwise.|28.0–31.0|
|`mimeType`|String|File’s MIME type.|28.0–31.0|
|`renditionUrl`|String|URL to the file’s rendition resource.|28.0–31.0|
|`renditionUrl​240By180`|String|URL to the 240 x 180 rendition resource for the file.For shared files, renditions process asynchronously after upload. For private files, renditions process when the first file preview is requested, and aren’t available immediately after the file is uploaded.|30.0–31.0|
|`renditionUrl​720By480`|String|URL to the 720 x 480 rendition resource for the file.For shared files, renditions process asynchronously after upload. For private files, renditions process when the first file preview is requested, and aren’t available immediately after the file is uploaded.|30.0–31.0|
|`textPreview`|String|Text preview of the file if available; `null` otherwise.|30.0–31.0|
|`thumb​120By90​RenditionStatus`|String|Specifies the rendering status of the 120 x 90 preview image of the file. One of these values:<ul><li>`Processing`—Image is being rendered.</li><li>`Failed`—Rendering process failed.</li><li>`Success`—Rendering process was successful.</li><li>`Na`—Rendering is not available for this image.</li></ul>|30.0–31.0|
|`thumb​240By180​RenditionStatus`|String|Specifies the rendering status of the 240 x 180 preview image of the file. One of these values:<ul><li>`Processing`—Image is being rendered.</li><li>`Failed`—Rendering process failed.</li><li>`Success`—Rendering process was successful.</li><li>`Na`—Rendering is not available for this image.</li></ul>|30.0–31.0|
|`thumb​720By480​RenditionStatus`|String|Specifies the rendering status of the 720 x 480 preview image of the file. One of these values:<ul><li>`Processing`—Image is being rendered.</li><li>`Failed`—Rendering process failed.</li><li>`Success`—Rendering process was successful.</li><li>`Na`—Rendering is not available for this image.</li></ul>|30.0–31.0|
|`title`|String|Title of the file.|28.0–31.0|
|`versionId`|String|18-character ID for this version of the content.|28.0–31.0|

