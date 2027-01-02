---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a3f8eb886a93d34338466ff568d5271231fa398087690f4454ff572d6c25f7a
title: FHIR Request
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-fhir-request.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e964b1a8ec697b5485351558ce3803a763b65b2404493b9421768c137896b7f0
products:
  - Life Sciences
---

# FHIR Request

Input representation for the supply of medication, along with information about how it should be administered.

​The ​Medication​​Request FH​I​R resource maps to the [MedicationRequest](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/fhir-r4-objects/hc-r4-api-objects-medicationrequest.md) object in​Salesforce​.

## Root XML tag

`<FhirRequestInput>`

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`medicationReference`|String|The reference of the medication request.|Optional|54.0|
|`status`|String|The status of the medication request.<br/>Possible values are:<br/><ul><li>`Active`</li><li>`Cancelled`</li><li>`Completed`</li><li>`Draft`</li><li>`Entered-in-Error`</li><li>`On-Hold`</li><li>`Stopped`</li><li>`Unknown`</li></ul>|Optional|54.0|
|`type`|String|The type of the medication request.<br/>Possible values are:<br/><ul><li>`Filler Order`</li><li>`Instance Order`</li><li>`Option`</li><li>`Original Order`</li><li>`Plan`</li><li>`Proposal`</li><li>`Reflex Order`</li></ul>|Optional|54.0|

