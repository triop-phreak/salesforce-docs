---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2bd1855e683d310e39c5e1fedce0f7ca695444c771badb178669a1493754512f
title: RuleLibraryHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-rulelibraryhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-rulelibraryhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58e786296006785966ba0e9603cd68518fca0e6514c0d806ead0b6381fc75c0d
products:
  - Salesforce Platform
---

# RuleLibraryHistory

History for tracked fields of RuleLibrary.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Rule Library History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`RuleLibraryId`|Rule Library ID|reference| |18| | |

