---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00c7863f2a104a7e883296ef0b167177c313495f9a740afe68272325ed5ccbe4
title: DocumentAttachmentMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-documentattachmentmap.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-documentattachmentmap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21a8c5922a94db5d315b99cf2cc90cbdd6eb78f7949ceacb5ad8d710dcd69545
products:
  - Salesforce Platform
---

# DocumentAttachmentMap

Maps the relationship between an EmailTemplate and its attachment, which is stored as a Document.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DocumentAttachmentMap](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_documentattachmentmap.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DocumentId`|Document ID|reference| |18| | |
|`DocumentSequence`|Attachment Sequence|int|9| | | |
|`Id`|Document Entity Map Id|id| |18| | |
|`ParentId`|Entity ID|reference| |18| | |

