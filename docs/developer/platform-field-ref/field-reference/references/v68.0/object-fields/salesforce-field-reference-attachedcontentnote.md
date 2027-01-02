---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ceafbe25058010f759262a2b2cea9a5840267ccc234e1e5eabe2a22d3ee1f7cb
title: AttachedContentNote
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-attachedcontentnote.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-attachedcontentnote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4994aa0f52804f4c7ca368f370f7ec75efc0fe6247887499cc7a8aecaea137ea
products:
  - Salesforce Platform
---

# AttachedContentNote

This read-only object contains all ContentNote objects associated with an object.This object is available in API version 35.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AttachedContentNote](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_attachedcontentnote.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContentDocumentId`|Content Document ID|reference| |18| | |
|`ContentSize`|Content Size|int|9| | | |
|`ContentSizeLong`|Content Size|long|18| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created|datetime| | | | |
|`FileExtension`|File Extension|string| |40| | |
|`FileType`|File Type|string| |20| | |
|`Id`|Note Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Content Modified Date|datetime| | | | |
|`LinkedEntityId`|Parent ID|reference| |18| | |
|`TextPreview`|Text Preview|string| |255| | |
|`Title`|Title|string| |255| | |

