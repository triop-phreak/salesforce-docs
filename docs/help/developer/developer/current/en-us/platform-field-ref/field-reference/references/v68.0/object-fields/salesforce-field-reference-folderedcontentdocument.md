---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e7758126bb7b3fc7ae215b1f7b9eb4887d67693763b3f36eabd7b8376056822
title: FolderedContentDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-folderedcontentdocument.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-folderedcontentdocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7e6bea030e0462508fbf35fceac139c9d9317c852b80d7094caa11fb90d801b
products:
  - Salesforce Platform
---

# FolderedContentDocument

Represents the relationship between a parent and child ContentFolderItem in a ContentWorkspace.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FolderedContentDocument](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_folderedcontentdocument.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContentDocumentId`|Content Document ID|reference| |18| | |
|`ContentSize`|Size|int|9| | | |
|`ContentSizeLong`|Size|long|18| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FileExtension`|File Extension|string| |40| | |
|`FileType`|File Type|string| |20| | |
|`Id`|Content Folder Member ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsFolder`|Is Folder|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentContentFolderId`|Parent Content Folder ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |

