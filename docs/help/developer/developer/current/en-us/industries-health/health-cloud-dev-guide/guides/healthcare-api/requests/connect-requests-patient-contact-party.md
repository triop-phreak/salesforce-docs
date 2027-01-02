---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 355aa2d7da49a27cf49a2264b13cdfdeed902e240c068922e57bd1b129ce8c98
title: Patient Contact Party Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-patient-contact-party.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-patient-contact-party.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8721745aee8209397b0fb9a0367fabcb3dfd32f0caf02bb0da2c7983dcf5c44b
products:
  - Life Sciences
---

# Patient Contact Party Input

The input representation of the patient contact party.

## JSON example


```nolang
{
   "PatientContactParty": [ {
      "relationship": {
        "coding": [
          {
            "display": "relative"
          }
        ]
      },
      "name": {
        "use": "official",
        "text": "Shawna Green",
        "family": "Green",
        "given": "Shawna",
        "prefix": "Mrs.",
        "suffix": "Sr."
      },
      "telecom": [
        {
          "system": "email",
          "value": "c@d3.com"
        },
        {
          "system": "phone",
          "value": "12345678",
          "use": "temp",
          "rank": 1
        }
      ],
      "address": {
        "use": "temp",
        "type": "postal",
        "line": "Green Household"
      },
      "organization": {
        "referenceResource": "Green Family Business",
        "referenceId": "XYZId"
      },
      "gender": "female",
      "periodStart": "1998-05-26T15:40:30.000Z",
      "periodEnd": "2021-08-09T15:40:30.000Z",
    } ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​Information`|[Custom Field Value Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-custom-field-value.md)[]|Adds additional information to any fields not mapped in this API.|Optional|53.0|
|`address`|[FHIR Address Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-address.md)|The address associated with the contact party, stored as ContactPointAddress records.|Optional|53.0|
|`gender`|String|The gender of the contact party.|Optional|53.0|
|`name`|[FHIR Human Name Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-human-name.md)|The name of the contact party, stored as PersonName records.|Optional|53.0|
|`organisation`|[FHIR Reference Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-reference.md)|The organization associated with the contact party.|Optional|53.0|
|`periodEnd`|String|The date until when the contact is associated with the patient.|Optional|53.0|
|`periodStart`|String|The date from when the contact is associated with the patient.|Optional|53.0|
|`relationship`|[FHIR Codeable Concept Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-codeable-concept.md)|The type of relationship between the contact party and the patient, recorded using a reference to Reciprocal Roles.|Optional|53.0|
|`telecom`|[FHIR Contact Point Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-contact-point.md)[]|The telecom information for the contact party, stored as ContactPointPhone records.|Optional|53.0|

