---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 567daa74979152e2d6d9827a0758d03a015f2e8ec535709884cabc3cc27c671d
title: ImpactStrategyAssignmentHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-impactstrategyassignmenthistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-impactstrategyassignmenthistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 198a6310b56b2f166681d00fc0c237db214f40df53c8f46948ce82e406f616df
products:
  - Salesforce Platform
---

# ImpactStrategyAssignmentHistory

History for tracked fields of ImpactStrategyAssignment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Impact Strategy Assignment History ID|id| |18| | |
|`ImpactStrategyAssignmentId`|Impact Strategy Assignment ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

