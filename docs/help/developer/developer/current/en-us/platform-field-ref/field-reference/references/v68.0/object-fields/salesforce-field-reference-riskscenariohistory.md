---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 824da161f9812da79aa6e8b0857787cb960a662ccf4cfdb4ce578ccc55928a81
title: RiskScenarioHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-riskscenariohistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-riskscenariohistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fee922e03620d2423bd266abeee04354b318956b559eb79f28814e576b3b00c0
products:
  - Salesforce Platform
---

# RiskScenarioHistory

History for tracked fields of RiskScenario.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Risk Scenario History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`RiskScenarioId`|Risk Scenario ID|reference| |18| | |

