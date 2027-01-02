---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01b531c4e3cbf561ae57889f8647f172bed817b13da9491b7930e850a662385e
title: ServiceRequestRelatedRecordHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-servicerequestrelatedrecordhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-servicerequestrelatedrecordhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 692bcc136e16a03e36b5066d4bcf47c0c6d4e7b6e33395192f3feb64747c3b33
products:
  - Salesforce Platform
---

# ServiceRequestRelatedRecordHistory

History for tracked fields of ServiceRequestRelatedRecord.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Service Request Related Record History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ServiceRequestRelatedRecordId`|Service Request Related Record ID|reference| |18| | |

