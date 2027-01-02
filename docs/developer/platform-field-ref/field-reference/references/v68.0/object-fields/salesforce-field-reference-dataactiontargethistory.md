---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 756745a5b6d3a61b8d4dda6ab9744aed65b24164c33198f0d6d8fea102c51704
title: DataActionTargetHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-dataactiontargethistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-dataactiontargethistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72cca529dfd7b7c9dfc93f078d5cb7fd56b615f948e7583848a4d2079e603369
products:
  - Salesforce Platform
---

# DataActionTargetHistory

History for tracked fields of DataActionTarget.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataActionTargetId`|Data Action Target ID|reference| |18| | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Data Action Target History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

