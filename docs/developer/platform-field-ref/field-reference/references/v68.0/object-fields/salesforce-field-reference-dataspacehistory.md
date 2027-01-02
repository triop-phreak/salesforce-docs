---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a10dd1e41fdac2f052f2c44da45c342bd3be4ca5504ad01739e9a9276142e4c9
title: DataSpaceHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-dataspacehistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-dataspacehistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 786577a9a0429c647e64678a4cd8563aee2434529fa3637368bc356405bb00eb
products:
  - Salesforce Platform
---

# DataSpaceHistory

History for tracked fields of DataSpace.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataSpaceId`|Data Space ID|reference| |18| | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Data Space History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

