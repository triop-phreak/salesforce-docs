---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f68798dbb74ac49bb1e63f022f2382ae2bb3124b3590843ecc678703af911f4
title: FHIR Dosage Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-fhir-dosage.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-dosage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7eb65aedd7117e128aaa019320e5dc1a7e6831f41f34f5fbccd37ce25d5f8c1e
products:
  - Life Sciences
---

# FHIR Dosage Input

The input representation of dosage information for a patient’s medication.

The Dosage FHIR resource maps to the [PatientMedicationDosage](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/fhir-r4-objects/hc-r4-api-objects-patientmedicationdosage.md) object in Salesforce.

## Root XML tag

`<FhirDosageInput>`

## JSON example


```nolang
{
   "sequence":"10.0",
   "text":"commentsText",
   "additionalInstruction":"Additioanl Instructions",
   "patientInstruction":"Patient Instructions",
   "asNeeded":"true",
   "site":{
   "salesforceId":"0iPxx00000000MbEAI" },
   "route":{
   "codeableConcept":{
   "text":"Burn of Ear route",
   "coding":[
   {
   "display":"Burn of ear route",
   "code":"123456700",
   "system":"http://sfdc.co",
   "version":"2.16.840.1.113883.6.96",
   "isActive":true,
   "isPrimary":true,
   "use":"Clinical",
   "userSelected":true,
   "startDate":"1993-11-09T15:40:30.000Z",
   "endDate":"2021-08-24T17:00:00.000Z",
   } ]
   }
   },
   "method":{
   "codeableConcept":{
   "text":"Burn of Ear Method",
   "coding":[
   {
   "display":"Burn of ear",
   "code":"1234567777",
   "system":"http://sfdc.co",
   "version":"2.16.840.1.113883.6.96",
   "isActive":true,
   "isPrimary":true,
   "use":"Clinical",
   "userSelected":true,
   "startDate":"1993-11-09T15:40:30.000Z",
   "endDate":"2021-08-24T17:00:00.000Z",
   } ]
   }
   },
   "doseAndRate":{
   "type":"Ordered",
   "dose":{
   "dosageQuantityType":"Dose",
   "dosageQuantityNumerator":"10",
   "dosageQuantityDenominator":"20",
   "dosageUnit":{
   "unitOfMeasure":{
   "unitCode":"MGTest",
   "description":"MG description",
   "type":"Custom" }
   }
   },
   "rate":{
   "dosageRateType":"Frequency Ratio",
   "dosageRateNumerator":"2",
   "dosageRateDenominator":"3",
   "dosageRateUnit":{
   "salesforceId":"0hExx0000000001EAA" }
   }
   },
   "sourceSystem":"http://sfdc.co",
   "sourceSystemId":"567890",
   "sourceSystemModified":"2012-07-26T15:40:30.000Z" 
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalInformation`|[Custom Field Value Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-custom-field-value.md)[]|The additional information associated with the medication for the patient.|Optional|54.0|
|`additionalInstruction`|String|The supplemental instructions or warnings associated with the medication for the patient.|Optional|54.0|
|`asNeeded`|Boolean|Indicates whether the medication is taken on an as-needed basis.|Optional|54.0|
|`doseAndRate`|[FHIR Dose And Rate Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-dose-and-rate.md)|The amount of dosage administration.|Optional|54.0|
|`method`|[FHIR Codeable Concept Or ID Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-codeable-concept-or-id.md)|The method of dosage administration.|Optional|54.0|
|`patientInstruction`|String|The patient or consumer instructions associated with this medication.|Optional|54.0|
|`route`|[FHIR Codeable Concept Or ID Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-codeable-concept-or-id.md)|The route of dosage adminisitration.|Optional|54.0|
|`sequence`|Double|The position of this medication in the sequence of medications prescribed to a patient.|Optional|54.0|
|`site`|[FHIR Codeable Concept Or ID Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-codeable-concept-or-id.md)|The site of dosage adminisitration.|Optional|54.0|
|`sourceSystem`|String|The source system from where the dosage record was brought into Salesforce.|Optional|54.0|
|`sourceSystemId`|String|The identifier of the dosage record in its source system.|Optional|54.0|
|`sourceSystemModified`|String|The date and time when the dosage record was last modified in its source system.|Optional|54.0|
|`text`|String|The free text dosage instructions associated with the medication for the patient.|Optional|54.0|

