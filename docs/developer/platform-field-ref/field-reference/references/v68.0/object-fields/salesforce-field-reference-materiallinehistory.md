---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0753073c275f7213fa7fd4718fae0d6d363aadb41617f05065d2ca8d4b75401
title: MaterialLineHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-materiallinehistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-materiallinehistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8c864b85c1dda14afd8c1609a6f71df59ded1fd03690603548c9ade97113776
products:
  - Salesforce Platform
---

# MaterialLineHistory

History for tracked fields of MaterialLine.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Material Line History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`MaterialLineId`|Material Line ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

