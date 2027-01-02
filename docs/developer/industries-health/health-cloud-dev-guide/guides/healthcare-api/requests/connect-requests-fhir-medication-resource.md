---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1dce449f04798ebd2aa5aca92e02556451d4cd554f763be35ac6e820f7c5c9f4
title: FHIR Medication Resource Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-fhir-medication-resource.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-medication-resource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56f4641a1dc0defb7adb691b748a7e3b6aba4f2ac68656893d3f47b325f12d69
products:
  - Life Sciences
---

# FHIR Medication Resource Input

The input representation of FHIR Medication.

The medication FHIR resource maps to the [Medication](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/fhir-r4-objects/hc-r4-api-objects-medication.md)​ object in Salesforce​.

## Root XML tag

`<FhirMedicationResourceInput>`

## JSON example


```nolang
{
   "medicationReference":{
   "referenceResource":"Medication",
   "referenceId":"",
   "salesforceId":"0itRM0000004CUkYAM",
   "relationship":""
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`medicationCodeableConcept`|[FHIR Codeable Concept Or ID Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-codeable-concept-or-id.md)|The codeable concept value of the medication.|Optional<br/>Note: This field must be specified if `medicationReference` is not specified.|54.0|
|`medicationReference`|[FHIR Reference Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-reference.md)|The reference of the medication request.|Optional<br/>Note: This field must be specified if `medicationCodeableConcept` is not specified.|54.0|

