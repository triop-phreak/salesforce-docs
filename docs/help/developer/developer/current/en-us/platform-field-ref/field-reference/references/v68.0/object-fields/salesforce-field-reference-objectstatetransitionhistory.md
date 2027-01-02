---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c95c3e24f5bd281a21c1ac4bd789efca8269d3181d47637732e90385435ee4d7
title: ObjectStateTransitionHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-objectstatetransitionhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-objectstatetransitionhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08d6132f635a439867184429fc2cea6524b2193705be18dfd3cf7e5b69480dc6
products:
  - Salesforce Platform
---

# ObjectStateTransitionHistory

History for tracked fields of ObjectStateTransition.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Object State Transition History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`ObjectStateTransitionId`|Object State Transition ID|reference| |18| | |
|`OldValue`|Old Value|anyType| |255| | |

