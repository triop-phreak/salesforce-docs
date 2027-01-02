---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ef499e989ce5158ae941f0bc5bf146fd1b557ca437edce8415a0d83d00e4447
title: DTRStdQuestionnaire
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-dtrstdquestionnaire.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/map-fhir-dtrstdquestionnaire.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a8266aa40a872fe34f7731eeda4986b3052e4a2f524e176a235fb7979b99a7a
products:
  - Health
---

# DTRStdQuestionnaire

The DTRStdQuestionnaire FHIR resource maps to the AssessmentDefinition, AssessmentQuestion, AssessmentQuestionResponse, and AssessmentQuestionVersion objects.

## FHIR V4.0 - Discovery Framework Data Model Mapping

Here’s how the fields defined by FHIR for [DTRStdQuestionnaire](https://build.fhir.org/ig/HL7/davinci-dtr/StructureDefinition-dtr-std-questionnaire.html) map to the fields in Salesforce.

|DTRStdQuestionnaire element|Salesforce Field|Type|Salesforce Cardinality|Notes|
|---------------------------|----------------|----|:--------------------:|-----|
|`Questionnaire.extension:performerType`|`AssessmentDefinition.PerformerType`|Multi-select Picklist|0.M|N/A|
|`Questionnaire.extension:entryMode`|`AssessmentQuestionResponse.DisplayType`|Picklist|0.1|N/A|
|`Questionnaire.effectivePeriod`|`AssessmentQuestionResponse.EffectiveStartDate`|DateTime|0.1|Since Salesforce doesn’t natively support the period data type, `Questionnaire.effectivePeriod` is flattened into a set of effective start date and effective end date fields.|
|`Questionnaire.effectivePeriod`|`AssessmentQuestionResponse.EffectiveEndDate`|DateTime|0.1|Since Salesforce doesn’t natively support the period data type, `Questionnaire.effectivePeriod` is flattened into a set of effective start date and effective end date fields.|
|`Questionnaire.item.extension:displayCategory`|`AssessmentQuestion.DisplayTextCategory`|Picklist|0.1|Select a display text category only when the data type is Text Block.|
|`Questionnaire.item.extension:displayCategory`|`AssessmentQuestionVersion.DisplayTextCategory`|Picklist|0.1|Select a display text category only when the data type is Text Block.|

