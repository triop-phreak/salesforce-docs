---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d05f1a988ec96c707883d7af38f390a677aabf182382501153abb02a89c37f3
title: CombinedAttachment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-combinedattachment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-combinedattachment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc604acbefc0148861be83b9f3e83473cdc410f0a10ba709b9429a628e791ecb
products:
  - Salesforce Platform
---

# CombinedAttachment

This read-only object contains all notes, attachments, Google Docs, documents uploaded to libraries in Salesforce CRM content, and files added to Chatter that are associated with a record.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CombinedAttachment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_combinedattachment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContentSize`|Content Size|int|9| | | |
|`ContentSizeLong`|Content Size|long|18| | | |
|`ContentUrl`|Content URL|url| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created|datetime| | | | |
|`ExternalDataSourceName`|External Data Source|string| |80| | |
|`ExternalDataSourceType`|Class ID|picklist| |80| | |
|`FileExtension`|File Extension|string| |40| | |
|`FileType`|File Type|string| |30| | |
|`Id`|Combined Attachment Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Content Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RecordType`|Type|string| |30| | |
|`SharingOption`|Prevent others from sharing and unsharing|picklist| |40| | |
|`Title`|Title|string| |255| | |

