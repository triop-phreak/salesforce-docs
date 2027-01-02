---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: acd088d3ab167959672c40c89bcb2fdf9865a8ea064c6cfbd03dd577529966e5
title: AccountRoleHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-accountrolehistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-accountrolehistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8d8b7aa489f377b1d1e5e32be17e70e46860db1640073ff486a2626f3af1a52
products:
  - Salesforce Platform
---

# AccountRoleHistory

History for tracked fields of AccountRole.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountRoleId`|Account Role ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Account Role History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

