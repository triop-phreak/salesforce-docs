---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d04fd580becd2df7a92394f64ad8493d59ed7de098f882802c23240075e3f1b6
title: AttachedContentDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-attachedcontentdocument.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-attachedcontentdocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6cc281b62888f12abafa19bbc20a5cc4376bc5567fbe55d87535a0473e98b7a
products:
  - Salesforce Platform
---

# AttachedContentDocument

This read-only object contains all ContentDocument objects associated with an object.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AttachedContentDocument](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_attachedcontentdocument.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContentDocumentId`|Content Document ID|reference| |18| | |
|`ContentSize`|Content Size|int|9| | | |
|`ContentSizeLong`|Content Size|long|18| | | |
|`ContentUrl`|Content URL|url| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created|datetime| | | | |
|`ExternalDataSourceName`|External Data Source|string| |80| | |
|`ExternalDataSourceType`|Class ID|picklist| |80| | |
|`FileExtension`|File Extension|string| |40| | |
|`FileType`|File Type|string| |20| | |
|`Id`|Content Document Link Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Content Modified Date|datetime| | | | |
|`LinkedEntityId`|Parent ID|reference| |18| | |
|`SharingOption`|Prevent others from sharing and unsharing|picklist| |40| | |
|`Title`|Title|string| |255| | |

