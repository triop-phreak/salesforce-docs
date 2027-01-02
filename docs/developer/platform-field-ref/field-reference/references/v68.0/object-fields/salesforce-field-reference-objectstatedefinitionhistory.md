---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dedf8e73f91bed5da319e12638b2d30ea7e15437e4c1a1dbd571f549d7940c8d
title: ObjectStateDefinitionHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-objectstatedefinitionhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-objectstatedefinitionhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 746767c53a0810889eb3c2d3e0289dccaecdd6b234106f1f60c224debb81bffd
products:
  - Salesforce Platform
---

# ObjectStateDefinitionHistory

History for tracked fields of ObjectStateDefinition.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Object State Definition History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`ObjectStateDefinitionId`|Object State Definition ID|reference| |18| | |
|`OldValue`|Old Value|anyType| |255| | |

