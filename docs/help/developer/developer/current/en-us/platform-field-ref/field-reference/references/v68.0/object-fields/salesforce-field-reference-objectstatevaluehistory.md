---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db6a4f0e625607a69f094f9dde04c0a2e66eaa2e8a68af66466bb0051baa7a70
title: ObjectStateValueHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-objectstatevaluehistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-objectstatevaluehistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e3c58c7a8d5c72e5c147a6f86f4039737057fc0224ff49feb3f0ac45fbbd3fb
products:
  - Salesforce Platform
---

# ObjectStateValueHistory

History for tracked fields of ObjectStateValue.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Object State Value History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`ObjectStateValueId`|Object State Value ID|reference| |18| | |
|`OldValue`|Old Value|anyType| |255| | |

