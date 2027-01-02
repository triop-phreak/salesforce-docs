---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1667f8b38c5d6a5c9891d22107db8f51c2cb30dcf1973df48878b906ee698f1
title: DataObjSecondaryIndexHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-dataobjsecondaryindexhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-dataobjsecondaryindexhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36aa268936cbc14b7586eaca2c154bb2da12481883d2008bbd28279f11683372
products:
  - Salesforce Platform
---

# DataObjSecondaryIndexHistory

History for tracked fields of DataObjSecondaryIndex.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataObjSecondaryIndexId`|Secondary Index ID|reference| |18| | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Secondary Index History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

