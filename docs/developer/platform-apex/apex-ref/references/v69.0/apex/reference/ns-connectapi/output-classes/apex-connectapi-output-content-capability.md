---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35bc93efb2f14894757cdc9fdc0b556724b33d758fa7052439a7ccbbf29939e2
title: ConnectApi.ContentCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-content-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-content-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e56bc2c3c930182bc01d7f5047d5bdc0ceebb1b8a4c18e0c4a12f3392a222d2b
products:
  - Salesforce Platform
---

# ConnectApi.ContentCapability

If a comment has this capability, it has a file attachment.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

For files attached to a feed post (instead of a comment) in version 36.0 and later, use [`ConnectApi.FilesCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-multiple-content-capability.md).

If content is deleted from a feed element after it’s posted or if the access to the content is changed to private, the `ConnectApi.ContentCapability` exists, however most of its properties are null.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`checksum`|String|MD5 checksum for the file.|32.0|
|`contentUrl`|String|URL of the content for links and Google docs.|32.0|
|`description`|String|Description of the attachment.|32.0|
|`downloadUrl`|String|URL to the content.|32.0|
|`fileExtension`|String|Extension of the file.|32.0|
|`fileSize`|String|Size of the file in bytes. If size cannot be determined, returns `Unknown`.|32.0|
|`fileType`|String|Type of file.|32.0|
|`hasPdfPreview`|Boolean|`true` if the file has a PDF preview available, `false` otherwise.|32.0|
|`id`|String|18-character ID of the content.|32.0|
|`isInMyFileSync`|Boolean|`true` if the file is synced with Salesforce Files Sync; `false` otherwise.|32.0|
|`mimeType`|String|MIME type of the file.|32.0|
|`renditionUrl`|String|URL to the rendition resource for the file. Renditions are processed asynchronously and may not be available immediately after the file has been uploaded.|32.0|
|`renditionUrl240By180`|String|URL to the 240x180 size rendition resource for the file. Renditions are processed asynchronously and may not be available immediately after the file has been uploaded.|32.0|
|`renditionUrl720By480`|String|URL to the 720x480 size rendition resource for the file. Renditions are processed asynchronously and may not be available immediately after the file has been uploaded.|32.0|
|`sharingOption`|[`ConnectApi.​FileSharingOption`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifilesharingoption)|Sharing option of the file. Values are:<ul><li>`Allowed`—Resharing of the file is allowed.</li><li>`Restricted`—Resharing of the file is restricted.</li></ul>|35.0|
|`textPreview`|String|Text preview of the file if available, `null` otherwise. The maximum number of characters is 200.|32.0|
|`thumb120By90​RenditionStatus`|String|The status of the rendering of the 120x90 pixel sized preview image of the file. Should be either Processing, Failed, Success, or Na if unavailable.|32.0|
|`thumb240By180​RenditionStatus`|String|The status of the rendering of the 240x180 pixel sized preview image of the file. Should be either Processing, Failed, Success, or Na if unavailable.|32.0|
|`thumb720By480​RenditionStatus`|String|The status of the rendering of the 720x480 pixel sized preview image of the file. Should be either Processing, Failed, Success, or Na if unavailable.|32.0|
|`title`|String|Title of the file.|32.0|
|`versionId`|String|Version ID of the file.|32.0|

**See Also**  


-   [ConnectApi.CommentCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-comment-capabilities.md)

