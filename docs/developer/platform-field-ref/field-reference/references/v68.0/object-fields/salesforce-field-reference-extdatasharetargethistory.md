---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d5cb72936ee738d9268f4d7aaf79827c5d589bb7a430862cbe1124c6ac94c76
title: ExtDataShareTargetHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-extdatasharetargethistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-extdatasharetargethistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d859ed9250c73b9ab91d27039ac4c8dce991faa7a88c7a984932e405ffbcb22
products:
  - Salesforce Platform
---

# ExtDataShareTargetHistory

History for tracked fields of ExtDataShareTarget.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`ExtDataShareTargetId`|Data Share Target ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Data Share Target History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

