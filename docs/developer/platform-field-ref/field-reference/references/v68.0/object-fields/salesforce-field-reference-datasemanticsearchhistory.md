---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94c39f1e0ea236164ab6414391a3ac3ca20b2de7f10a296e946f1678c9093b5e
title: DataSemanticSearchHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-datasemanticsearchhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-datasemanticsearchhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81ca68de65e256a58155d26288e42a3579790c8b206854f2db21f89b941c70d1
products:
  - Salesforce Platform
---

# DataSemanticSearchHistory

History for tracked fields of DataSemanticSearch.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataSemanticSearchId`|Data Semantic Search ID|reference| |18| | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Search Index History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

