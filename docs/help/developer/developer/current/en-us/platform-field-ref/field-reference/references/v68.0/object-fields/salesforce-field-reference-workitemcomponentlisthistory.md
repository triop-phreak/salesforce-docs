---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3edc35961551418ff594ea35ea5ab9fb07fc6d616c10d90eb5cd162967e40052
title: WorkItemComponentListHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-workitemcomponentlisthistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-workitemcomponentlisthistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57fb3c563b1df51eafefad2f3d4c8efc3543ce9d7cf9301291477fe757dcd377
products:
  - Salesforce Platform
---

# WorkItemComponentListHistory

History for tracked fields of WorkItemComponentList.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Work Item Component List History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`WorkItemComponentListId`|Work Item Component List ID|reference| |18| | |

