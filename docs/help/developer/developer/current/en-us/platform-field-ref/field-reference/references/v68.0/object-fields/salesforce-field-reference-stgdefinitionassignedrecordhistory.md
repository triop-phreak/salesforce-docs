---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b18448066dc01dbe775607bf76782a929b5c1e2ad15bb4c138a0d433896f2a6
title: StgDefinitionAssignedRecordHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-stgdefinitionassignedrecordhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-stgdefinitionassignedrecordhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85f0dd5de13d23095d606b091e2e2c38c061770a7eb6ef7c9f4234a55d31cb9a
products:
  - Salesforce Platform
---

# StgDefinitionAssignedRecordHistory

History for tracked fields of StgDefinitionAssignedRecord.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Stage Definition Assigned Record History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`StgDefinitionAssignedRecordId`|Stage Definition Assigned Record ID|reference| |18| | |

