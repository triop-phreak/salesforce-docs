---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91e4c3fad64fe963e427b3977139ea8056894689c0a470ccb1f084b7d25a2bae
title: ContentFolderItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contentfolderitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contentfolderitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d165d1b84cd798d18efcb75437b7c161ca97f341c63a1c1ba26f4f7e8646b2e
products:
  - Salesforce Platform
---

# ContentFolderItem

Represents a file (ContentDocument) or folder (ContentFolder) that resides in a ContentFolder in a ContentWorkspace. This object is available in API version 35.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContentFolderItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentfolderitem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContentSize`|Size|int|9| | | |
|`ContentSizeLong`|Size|long|18| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FileExtension`|File Extension|string| |40| | |
|`FileType`|File Type|string| |20| | |
|`Id`|Content Folder Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsFolder`|Is Folder|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentContentFolderId`|Parent Content Folder ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |

