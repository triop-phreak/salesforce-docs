---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a6ab7ba69b2c9634744f227a3f69758fa2f366916e5b058c6e88d6f83877349
title: DTRQuestionnaireResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-dtrquestionnaireresponse.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/map-fhir-dtrquestionnaireresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8c326ca75610f29ecb8aac8edc6c3e4cd557a1b9de131adb740c57e40158360
products:
  - Health
---

# DTRQuestionnaireResponse

The DTRQuestionnaireResponse FHIR resource maps to the Assessment and AssessmentReason object.

## FHIR V4.0 - Discovery Framework Data Model Mapping

Here’s how the fields defined by FHIR for [DTRQuestionnaireResponse](https://build.fhir.org/ig/HL7/davinci-dtr/StructureDefinition-dtr-questionnaireresponse.html) map to the fields in Salesforce.

|DTRQuestionnaireResponse element|Salesforce Field|Type|Salesforce Cardinality|Notes|
|--------------------------------|----------------|----|:--------------------:|-----|
|`QuestionnaireResponse.authored`|`Assessment.CompletedDateTime`|DateTime|0.1|N/A|
|`QuestionnaireResponse.author`|`Assessment.Assessor`|Reference: Account, Contact, Healthcare Provider, User|0.1|N/A|
|`QuestionnaireResponse.Identifier`|`Assessment.Identifier`|String|0.1|N/A|
|`QuestionnaireResponse.item.answer.extension:origin`|`AssessmentQuestionResponse.OriginType`|Picklist|0.1|See [InformationOrigin](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/map_fhir_informationorigin.htm) to learn how the AssessmentQuestionResponse fields map to the elements in the InformationOrigin resource.|
|`QuestionnaireResponse.item.answer.extension:origin`|`AssessmentQuestionResponse.ReviewerId`|Reference: Account, Contact, Healthcare Provider, User|0.1|See [InformationOrigin](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/map_fhir_informationorigin.htm) to learn how the AssessmentQuestionResponse fields map to the elements in the InformationOrigin resource.|
|`QuestionnaireResponse.item.answer.extension:origin`|`AssessmentQuestionResponse.ReviewerRoleId`|Reference: Code Set, Code Set Bundle|0.M|See [InformationOrigin](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/map_fhir_informationorigin.htm) to learn how the AssessmentQuestionResponse fields map to the elements in the InformationOrigin resource.|
|`QuestionnaireResponse.extension:context`|`AssessmentReason.ReferenceRecordId`|Reference: Clinical Service Request, Medication Request|0.M|N/A|
|`QuestionnaireResponse.extension:context`|`AssessmentReason.ReferenceValue`|String Plus Clob|0.M|N/A|

