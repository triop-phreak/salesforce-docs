---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82cca021d891e964211611f87a901c8809048e80cf1be87f043b3a675909b699
title: MaterialLineGroupHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-materiallinegrouphistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-materiallinegrouphistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8aa6bcab7ca3d45ee403cc729f3451f98da91c954df858c59e87f4677580808
products:
  - Salesforce Platform
---

# MaterialLineGroupHistory

History for tracked fields of MaterialLineGroup.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Material Line Group History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`MaterialLineGroupId`|Material Line Group ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

