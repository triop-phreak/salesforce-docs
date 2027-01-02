---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f04aaec7747747412d97915ae839b92d7f82724a1602214152c5f73ed6540bf7
title: ActivationTargetHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-activationtargethistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-activationtargethistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3d5d80e8f592b4a85611fa4254e91c631b1350fea155524c46724add4256c3c
products:
  - Salesforce Platform
---

# ActivationTargetHistory

History for tracked fields of ActivationTarget.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivationTargetId`|Partner Profile ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Activation Target History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

