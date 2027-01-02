---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f9506c20699b3d3886ed3e1bff04323f1f36b69aa5ee325256d2ce15f1290e5
title: FHIR Medication Statement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-fhir-medication-statemen.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-medication-statemen.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe0e4039c7cf23b6b423878bd2a7a0468f1efa284703971eb0122c61887ac1f4
products:
  - Life Sciences
---

# FHIR Medication Statement

Input representation for the Medication Statement FHIR object.

This is a record of medication that the patient is currently taking or has taken in the past. The Medication Statement FHIR resource maps to the [MedicationStatement](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/fhir-r4-objects/hc-r4-api-objects-medicationstatement.md) object in Salesforce.

## Root XML tag

`<FhirMedicationStatementInput>`

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalInformation`|[Custom Field Value Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-custom-field-value.md)[]|Additional information associated with the medication statement.|Optional|54.0|
|`basedOn`|[FHIR Reference Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-reference.md)[]|Additional information based on which the medication statement is prepared.|Optional|54.0|
|`category`|String|The category of the medication statement.|Optional|54.0|
|`context`|[FHIR Reference Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-reference.md)|The specific context associated with the medication.|Optional|54.0|
|`dateAsserted`|String|The date and time the medication statement is made.|Optional|54.0|
|`derivedFrom`|[FHIR Reference Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-reference.md)[]|Additional information about where the medication statement is derived.|Optional|54.0|
|`dosage`|[FHIR Dosage Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-dosage.md)[]|Represents the dosage information set for medication.|Optional|54.0|
|`effectiveEndDateTime`|String|The stated end date and time for the medication.|Optional|54.0|
|`effectiveStartDateTime`|String|The stated start date and time for the medication.|Optional|54.0|
|`identifier`|[FHIR Identifier Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-identifier.md)[]|Set an identifier value to the medication statement.|Optional|54.0|
|`informationSource`|[FHIR Reference Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-reference.md)|Set who or where the information in the medication statement came from.|Optional|54.0|
|`medication`|[FHIR Medication Resource Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-medication-resource.md)|Represents detailed information about different medications.|Required|54.0|
|`partOf`|[FHIR Reference Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-reference.md)[]|Validates only references of medication dispense, medication statement, procedure, observation are passed.|Optional|54.0|
|`reasonCode`|[FHIR Codeable Concept Or ID Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-codeable-concept-or-id.md)[]|The system-defined code that specifies the reason for the medication.|Optional|54.0|
|`reasonReference`|[FHIR Reference Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-reference.md)[]|The observation, condition, or diagnostic report that warranted the medication.|Optional|54.0|
|`sourceSystem`|String|The name of the system this record came from.|Optional|54.0|
|`sourceSystemId`|String|The ID of this record in its source system.|Optional|54.0|
|`sourceSystemModified`|String|The date on which this item was last changed in the source system.|Optional|54.0|
|`status`|String|The status of the medication in this statement.<br/>Possible values are:<br/><ul><li>`Active`</li><li>`Completed`</li><li>`Entered-in-Error`</li><li>`Intended`</li><li>`Not-Taken`</li><li>`On-Hold`</li><li>`Stopped`</li><li>`Unknown`</li></ul>|Required|54.0|
|`statusReason`|[FHIR Codeable Concept Or ID Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-codeable-concept-or-id.md)[]|The reason for the medication status.|Optional|54.0|

