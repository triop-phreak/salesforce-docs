---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1ae5d4d8c5fb9886d35a4f68840e5e8663d8ed34c93d912851f9e027187b8a6
title: DataStreamHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-datastreamhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-datastreamhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c148f886613a6107fac326f1e45c8643a58d75b99d9e7c18c2b8807d4883d584
products:
  - Salesforce Platform
---

# DataStreamHistory

History for tracked fields of DataStream.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataStreamId`|Data Stream ID|reference| |18| | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Data Stream History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

