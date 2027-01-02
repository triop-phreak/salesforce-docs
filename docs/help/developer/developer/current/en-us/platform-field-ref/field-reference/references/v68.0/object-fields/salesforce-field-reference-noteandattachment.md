---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7403df74fd6b357527e494e5356d4e6e499c594c889027eeebe497c15d45b46
title: NoteAndAttachment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-noteandattachment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-noteandattachment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f7a10151c00b40741019fa948dde832974e6eb99ee2b475c439da5caa9a0d8e
products:
  - Salesforce Platform
---

# NoteAndAttachment

This read-only object contains all notes and attachments associated with an object.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [NoteAndAttachment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_noteandattachment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Note or Attachment Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsNote`|Is Note|boolean| | | | |
|`IsPrivate`|Private|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentId`|Parent ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |80| | |

