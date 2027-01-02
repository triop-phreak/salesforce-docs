---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66b6da4fccf58fce500becad2f07a8dbd21a68a9f53c4d0785eb4e919cdb8fe0
title: ConnectApi.FilePreviewCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-file-preview-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-file-preview-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9ac26decd9185ec2ddfe6281c309ee4d539cde80778def7257bf17c8a345047
products:
  - Salesforce Platform
---

# ConnectApi.FilePreviewCollection

A collection of file previews.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`fileId`|String|ID of the file.|39.0|
|`previews`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​FilePreview`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-file-preview.md#connectapifilepreview)>|Previews supported for the file.|39.0|
|`url`|String|URL to the current page of file previews.|39.0|
|`versionNumber`|String|Version number of the file.|40.0|

**See Also**  


-   [ConnectApi.InlineImageSegment](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-inline-image-message-segment.md)

