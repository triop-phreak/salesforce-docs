---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2986f48ba069743668377d763142a22dcf712bd6804e1120faada6900e900a8c
title: RiskEvaluationHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-riskevaluationhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-riskevaluationhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b00e86a446234daa0f38d650619ee60b3e1d11612a9e538896bfa3998136352
products:
  - Salesforce Platform
---

# RiskEvaluationHistory

History for tracked fields of RiskEvaluation.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Risk Evaluation History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`RiskEvaluationId`|Risk Evaluation ID|reference| |18| | |

