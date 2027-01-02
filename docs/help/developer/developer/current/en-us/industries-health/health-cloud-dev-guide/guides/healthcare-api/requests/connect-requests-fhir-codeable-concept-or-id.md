---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3b0319e0df790cd4787b8becdeb73a8376249a3235167cd08fe9a1efc08372e
title: FHIR Codeable Concept Or ID Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-fhir-codeable-concept-or-id.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-codeable-concept-or-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb30d4e6bd60625d06c78b0a906dca3bcf783119c957f1317c49dc3c50ba2728
products:
  - Life Sciences
---

# FHIR Codeable Concept Or ID Input

Input representation for FHIR Codeable Concept or ID.

## Root XML tag

`<FhirCodeableConceptOrIdInput>`

## JSON example


```nolang
{
   "codeableConcept":{
   "text":"Burn of Ear status reason",
   "coding":[ {
   "display":"Burn of status reasonn ear",
   "code":"1234995607",
   "system":"http://sfdc.co",
   "version":"2.16.840.1.113883.6.96",
   "isActive":true,
   "isPrimary":true,
   "use":"Clinical",
   "userSelected":true,
   "startDate":"1993-11-09T15:40:30.000Z",
   "endDate":"2021-08-24T17:00:00.000Z"
   }
   ] }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`codeableConcept`|[FHIR Codeable Concept](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-codeable-concept.md)|Represents the CodeableConcept FHIR object.|Required<br/>Note: Optional if `salesforceId` is specified.|54.0|
|`salesforceId`|String|The ID of the Salesforce record.|Required<br/>Note: Optional if `codeableConcept` is specified.|54.0|

