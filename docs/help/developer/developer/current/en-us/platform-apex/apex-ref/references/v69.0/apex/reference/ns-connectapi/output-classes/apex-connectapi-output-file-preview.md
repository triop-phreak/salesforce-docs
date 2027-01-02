---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b5ea06a11cf228b60f18662108f75ffdd397f701a4cde6b553177752a1cf0d7
title: ConnectApi.FilePreview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-file-preview.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-file-preview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f534f3330bb51bd06f2dc9f47d17f84c5879347aeda1ecca0d586e420563b0b
products:
  - Salesforce Platform
---

# ConnectApi.FilePreview

A file preview.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`format`|[`ConnectApi.​FilePreviewFormat`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifilepreviewformat)|The format of the preview. Values are:<ul><li>`Audio`—Preview format is MP3.</li><li>`Jpg`—Preview format is JPG.</li><li>`Pdf`—Preview format is PDF.</li><li>`Svg`—Preview format is compressed SVG.</li><li>`Thumbnail`—Preview format is 240 x 180 PNG.</li><li>`ThumbnailBig`—Preview format is 720 x 480 PNG.</li><li>`ThumbnailTiny`—Preview format is 120 x 90 PNG.</li><li>`Video`—Preview format is MP4.</li></ul>|39.0|
|`previewUrlCount`|Integer|The total number of preview URLs for this preview format.|39.0|
|`previewUrls`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​FilePreviewUrl`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-file-preview-url.md#connectapifilepreviewurl)>|A list of file preview URLs.|39.0|
|`status`|[`ConnectApi.​FilePreviewStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifilepreviewstatus)|The availability status of the preview. Values are:<ul><li>`Available`—Preview is available.</li><li>`InProgress`—Preview is being processed.</li><li>`NotAvailable`—Preview is unavailable.</li><li>`NotScheduled`—Generation of the preview isn’t scheduled yet.</li></ul>|39.0|
|`url`|String|The URL for the file preview.|39.0|

**See Also**  


-   [ConnectApi.FilePreviewCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-file-preview-collection.md)

