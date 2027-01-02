---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd9611cfcbf82ee65fb5e3b20f677edef8494ba7294eaca6c059ddcfe12f12cc
title: Care Authorization Request Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-care-authorization-request-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-care-authorization-request-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 741da236a718458087d2568cb37d7b50c96253d25286ff41608c403967cc9eba
products:
  - Life Sciences
---

# Care Authorization Request Input

A complete care authorization request.

## Root XML tag

`<careAuthorization>`

## JSON example


```nolang
{
  "careRequestCase": {
    "caseOrigin": "Web",
    "subject": "Case No 10"
  },
  "contentDocumentLinks": [
    {
      "id": "069xx0000004CNZAA2"
    },
    {
      "id": "069xx0000004CNYAA2"
    }
  ],
  "assessmentLinks": [
    {
      "id": "0U3SG00000068Cb0AI"
    }
  ],
  "patient": {
    "lastName": "Fedex",
    "firstName": "Roger"
  },
  "careRequestItems": [
    {
      "name": "95810",
      "codeType": "CPT",
      "sourceSystem": "source_system_name",
      "codeDescription": "Dysuria",
      "sourceSystemIdentifier": "0015cmi",
      "quantity": "15"
    }
  ],
  "careRequestDrugs": [
    {
      "sourceSystem": "source_system_name",
      "daysSupply": "10",
      "frequency": "16",
      "name": "Metoprolol"
    }
  ],
  "careRequest": {
    "requestingPractitionerSpecialty": "Neurologist",
    "placeOfService": "InPatient",
    "sourceSystemIdentifier": "0015",
    "name": "Care Request 15",
    "requestingPractitionerLicense": "M.D",
    "sourceSystem": "source_system_name",
    "servicingPractitionerLicense": "M.D",
    "servicingPractitionerSpecialty": "Hospitalist",
    "recordType": "Complaint"
  },
  "careDiagnoses": [
    {
      "sourceSystem": "ajSource",
      "name": "G47.30",
      "codeDescription": "Sleep apnea, unspecified",
      "codeType": "ICD-10-CM"
    }
  ]
}

```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`assessmentLinks`|[Assessment Links Input](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/connect_requests_assessment_links_input.htm)[]|The details of the associated assessments used as the supporting content.|Optional|55.0|
|`careDiagnoses`|[Care Diagnosis Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-care-diagnosis-input.md)[]|List of associated diagnosis including code type, name, and description. One or more care diagnoses can be associated with a care request.|Optional|46.0|
|`careRequest`|[Care Request Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-care-request-input.md)[]|The general details of a care-related request including member information, admission date, decision reason, and so on. A single request can contain multiple diagnoses, services, or drugs. Care requests include prior authorizations for drugs and services, admission notifications, concurrent review of admissions, appeals, complaints, and grievances.|Optional|46.0|
|`careRequestDrugs`|[Care Request Drug Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-care-request-drug-input.md)[]|List of requested drug including name, strength, frequency, and instructions for administration. One or more drug requests can be associated with a care request.|Optional|46.0|
|`careRequestItems`|[Care Request Item Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-care-request-item-input.md)[]|The details of a care service request, including name, modifiers, and the effective date. One or more care service requests can be associated with a care request.|Optional|46.0|
|`contentDocumentLinks`|[Documents Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-content-document-input.md)[]|List of clinical documents to be attached as content document links to the prior authorization request.|Optional|55.0|
|`careRequestCase`|[Care Request Case Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-care-authorization-case-input.md)[]|Case related to the care request.|Optional|46.0|
|`patient`|[Care Request Patient Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-care-authorization-patient-input.md)[]|The patient for whom the request is being raised.|Optional|46.0|
|`subscriber`|[Care Request Subscriber Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-subscriber-input.md)[]|The primary member on the plan.|Optional|46.0|
|`transportLocations`|[Transport Location Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-transport-location-input.md)[]|List of Transport Locations.|Optional|46.0|

