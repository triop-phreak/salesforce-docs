---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f997f96050a11f6765c373a4f2ab046da67901fca3b03e804376e5986d42ae4d
title: MktMLModelHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-mktmlmodelhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-mktmlmodelhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44b307493215ad0379094548e1e36abe39fec9cfba4567da497c67645edc9601
products:
  - Salesforce Platform
---

# MktMLModelHistory

History for tracked fields of MktMLModel.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Model History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`MktMLModelId`|Model ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

