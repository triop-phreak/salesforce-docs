---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43b5cca374fc0a3b5a3b1e515769cccaa56a40b30abf3a970c54ef26aa52d10b
title: GeneratedDocumentHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-generateddocumenthistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-generateddocumenthistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1048013bc90108429df07c1cc69085c5b9277412235bb70c380d48c82483679b
products:
  - Salesforce Platform
---

# GeneratedDocumentHistory

History for tracked fields of GeneratedDocument.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`GeneratedDocumentId`|Generated Document ID|reference| |18| | |
|`Id`|Generated Document History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

