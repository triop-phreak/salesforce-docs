---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12be9ee8349b82ef1d02c38266d52074b4645e6b3308cc599ab3011fd3ae289a
title: ProgramCohortHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-programcohorthistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-programcohorthistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31f5833674f478d5d752f31efa63fb6a48602cd02dd18e2d441185811848c23b
products:
  - Salesforce Platform
---

# ProgramCohortHistory

History for tracked fields of ProgramCohort.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Program Cohort History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProgramCohortId`|Program Cohort ID|reference| |18| | |

