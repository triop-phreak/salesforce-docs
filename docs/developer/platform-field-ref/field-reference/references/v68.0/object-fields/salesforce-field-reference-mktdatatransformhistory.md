---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4423df31a7779ad16e28037111781a8158ed743d4886d628d3ffe69207b4fcf6
title: MktDataTransformHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-mktdatatransformhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-mktdatatransformhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40ce556e0c733f84c526e812c63e1c2655ac7126e27a6b92376ba8b8013dd080
products:
  - Salesforce Platform
---

# MktDataTransformHistory

History for tracked fields of MktDataTransform.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Data Transform History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`MktDataTransformId`|Data Transform ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

