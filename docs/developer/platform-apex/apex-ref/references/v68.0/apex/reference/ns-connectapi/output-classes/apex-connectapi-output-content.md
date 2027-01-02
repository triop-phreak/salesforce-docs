---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e2d4b86d90b2b6bd36db6e0ac35efd49efc7ff13163cf830ec2ee2a593c57d7
title: ConnectApi.Content
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-content.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-content.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73bb355b7a4f0b4cdbf66bd896312ad2df5459914f8b92de6a2f314e667a2ded
products:
  - Salesforce Platform
---

# ConnectApi.Content

A file attached to a feed item.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`checksum`|String|MD5 checksum for the file.|36.0|
|`contentUrl`|String|URL of the content for links.|36.0|
|`description`|String|Description of the attachment.|36.0|
|`downloadUrl`|String|URL to the content.|36.0|
|`fileExtension`|String|Extension of the file.|36.0|
|`fileSize`|String|Size of the file in bytes. If size can’t be determined, returns `unknown`.|36.0|
|`fileType`|String|Type of file, such as PDF.|36.0|
|`hasPdfPreview`|Boolean|`true` if the file has a PDF preview available; `false` otherwise.|36.0|
|`id`|String|18-character ID of the content.|36.0|
|`imageDetails`|[`ConnectApi.ContentImageFileDetails`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-image-file-detail.md)|Image details, or `null` if the file isn’t an image.|40.0|
|`isInMyFileSync`|Boolean|`true` if the file is synced with Salesforce Files Sync.<br/>Note: Salesforce Files Sync was retired on May 25, 2018.|36.0|
|`mimeType`|String|MIME type of the file.|36.0|
|`renditionUrl`|String|URL to the rendition resource for the file. For shared files, renditions process asynchronously after upload. For private files, renditions process when the first file preview is requested, and aren’t available immediately after the file is uploaded.|36.0|
|`renditionUrl​240By180`|String|URL to the 240 x 180 pixel rendition resource for the file. For shared files, renditions process asynchronously after upload. For private files, renditions process when the first file preview is requested, and aren’t available immediately after the file is uploaded.|36.0|
|`renditionUrl​720By480`|String|URL to the 720 x 480 pixel rendition resource for the file. For shared files, renditions process asynchronously after upload. For private files, renditions process when the first file preview is requested, and aren’t available immediately after the file is uploaded.|36.0|
|`sharingOption`|[`ConnectApi.​FileSharingOption`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifilesharingoption)|Sharing option of the file. Values are:<ul><li>`Allowed`—Resharing of the file is allowed.</li><li>`Restricted`—Resharing of the file is restricted.</li></ul>|36.0|
|`textPreview`|String|Text preview of the file if available; `null` otherwise.|36.0|
|`thumb120By90​RenditionStatus`|String|Specifies the rendering status of the 120 x 90 preview image of the file. One of these values:<ul><li>`Processing`—Image is being rendered.</li><li>`Failed`—Rendering process failed.</li><li>`Success`—Rendering process was successful.</li><li>`Na`—Rendering is not available for this image.</li></ul>|36.0|
|`thumb240By180​RenditionStatus`|String|Specifies the rendering status of the 240 x 180 preview image of the file. One of these values:<ul><li>`Processing`—Image is being rendered.</li><li>`Failed`—Rendering process failed.</li><li>`Success`—Rendering process was successful.</li><li>`Na`—Rendering is not available for this image.</li></ul>|36.0|
|`thumb720By480​RenditionStatus`|String|Specifies the rendering status of the 720 x 480 preview image of the file. One of these values:<ul><li>`Processing`—Image is being rendered.</li><li>`Failed`—Rendering process failed.</li><li>`Success`—Rendering process was successful.</li><li>`Na`—Rendering is not available for this image.</li></ul>|36.0|
|`title`|String|Title of the file.|36.0|
|`versionId`|String|Version ID of the file.|36.0|

**See Also**  


-   [ConnectApi.FilesCapability](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-multiple-content-capability.md)

