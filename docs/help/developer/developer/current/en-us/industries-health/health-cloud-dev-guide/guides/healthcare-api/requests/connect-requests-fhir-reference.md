---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abbb25e578ce02c3c92846a5c66340ee77891ae9c24dcf7e82842d5f119f296e
title: FHIR Reference Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-fhir-reference.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb4e65b789efca87935c5477910bf8a091616f0bbd2ff801f664dfba980a6e25
products:
  - Life Sciences
---

# FHIR Reference Input

The input representation for the Reference FHIR object.

## Root XML tag

`<FhirReferenceInput>`

## JSON example


```nolang
{
   "reference": {
      "referenceResource": "practitioner",
      "referenceId": "ABCId",
      "relationship": "Oncologist"
   }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`referenceId`|String|The ID of the medication or practitioner (healthcare provider) record or the managing organization (account) record in the source system.|Required<br/>Note: Optional if `salesforceId` is specified.|53.0|
|`referenceResource`|String|The FHIR resource referred to. For example, organization or practitioner.|Required|53.0|
|`relationship`|String|The relationship between the patient and the healthcare provider or the managing organization, stored using the Reciprocal Roles records.|Optional|53.0|
|`salesforceId`|String|The Salesforce ID of the record that’s created in Salesforce.|Required<br/>Note: Optional if `referenceId` is specified.|54.0|

