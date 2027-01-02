---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f091eb2739182b66ec0e04221b85368bb7bb748f5646d3ffca6cac1cd437451
title: Patients (GET, POST, PUT)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/patients/connect-resources-create-get-update-patients.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-create-get-update-patients.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d06f96414cbb047f87baceda50c8814c50bdf9c6ac4df6994934f2bd5534a456
products:
  - Life Sciences
---

# Patients (GET, POST, PUT)

Retrieve the FHIR patient resource record details. Create or update a patient record rather than making multiple separate calls to the objects in Salesforce.

**note:** We recommend limiting the number of concurrent requests in your org to five. If you exceed this number, the Patients API request can fail.

The update request deletes all child records associated with a patient and recreates them. For example, when you update a patient record having three PersonName records and five Identifier records as child records, the API first deletes all the PersonName and Identifier child records and then reinserts them. If something goes wrong while updating data, the API rolls back to prevent leaving orphan records behind.

## Resource for POST


```nolang
/connect/health/patients
```

## Resource for GET, PUT


```nolang
/connect/health/patients/${patientId}
```

## Example URI


```nolang
/services/data/v53.0/connect/health/patients/001x0000005CQbtAAG
```

## Available Version

53.0

## Requires Chatter

No

## HTTP Methods

GET, POST, PUT

## Response Body for GET

[Patient Get Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-patient-get-output.md)

## JSON example


```nolang
{
  "active": true,
  "identifier": [
    {
      "assigner": {
        "referenceResource": "Organization",
        "referenceId": "Org12345XYZ"
      },
      "type": {
        "text": "Passport Number",
        "coding": [
          {
            "display": "Passport number",
            "code": "PPN",
            "isActive": true,
            "use": "Identifier"
          }
        ]
      },
      "value": "ABCD5678XYZ"
    }
  ],
  "name": [
    {
      "use": "alias",
      "text": "Charles Green",
      "family": "Green",
      "given": "Charles",
      "prefix": "Mr.",
      "suffix": "Sr."
    }
  ],
  "communication": [
    {
      "language": "English",
      "preferenceRank": 1
    }
  ],
  "address": [
    {
      "use": "temp",
      "type": "postal",
      "line": "Green Household"
    }
  ],
  "telecom": [
    {
      "system": "email",
      "value": "a@bc.com"
    }
  ],
  "gender": "male",
  "birthDate": "2000-09-12T18:13:41Z",
  "maritalStatus": "married",
  "contact": [
    {
      "relationship": {
        "coding": [
          {
            "display": "Partner"
          }
        ]
      },
      "name": {
        "use": "Temp",
        "text": "Shawna Green",
        "family": "Green",
        "given": "Shawna",
        "prefix": "Mrs.",
        "suffix": "Jr."
      },
      "telecom": [
        {
          "system": "email",
          "value": "c@de.com"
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
      }
    }
  ],
  "generalPractitioner": [
    {
      "referenceResource": "Practitioner",
      "referenceId": "PRAC789XYZ",
      "relationship": "Plastic Surgeon"
    }
  ],
  "managingOrganisation": {
    "referenceResource": "Organization",
    "referenceId": "MI9007GBE"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`active`|Boolean|Indicates whether the patient record is active or not.|Optional|53.0|
|`additional​Information`|[Custom Field Value Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-custom-field-value.md)[]|Adds additional information to any fields not mapped in this API.|Optional|53.0|
|`address`|[FHIR Address Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-fhir-address.md)[]|The address of the patient.|Optional|53.0|
|`birthDate`|String|The date of birth of the patient.|Optional|53.0|
|`communication`|[Patient Communication Language Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-patient-communication-language.md)[]|The languages of communication associated with the patient.|Optional|53.0|
|`contact`|[Contact Party For Patient Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-patient-contact-party.md)[]|The contact associated with the patient record, modeled as a person account. Contacts are connected to patients using the Contact​Contact​Relation__c junction object.|Optional|53.0|
|`deceased​​​DateTime`|String|The date and time of the patient’s death.|Optional|53.0|
|`gender`|String|The gender of the patient.|Optional|53.0|
|`general​Practitioner`|[FHIR Reference Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-fhir-reference.md)[]|The practitioners associated with the patient, modeled as either person accounts or Contacts and HealthcareProvider records. Practitioners are connected to patients using the Contact​Contact​Relation__c junction object​.|Optional|53.0|
|`identifier`|[FHIR Identifier Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-fhir-identifier.md)[]|The identifier information for the patient, stored as Identifier records that reference the patient record using their `Identifier​.Parent​RecordId` field.|Optional|53.0|
|`managing​Organisation`|[FHIR Reference Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-fhir-reference.md)|The organization that manages the patient record, referenced using a lookup to the Account object. Managing organizations are connected to patients using the Account​Contact​Relation​ junction object​.|Optional|53.0|
|`maritalStatus`|String|The current marital status of the patient.|Optional|53.0|
|`multiple​BirthInteger`|Integer|The birth order of the patient, in the event that the patient was a part of a multiple birth event.|Optional|53.0|
|`name`|[FHIR Human Name Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-fhir-human-name.md)[]|The names of the patient, stored as a PersonName record.|Optional|53.0|
|`sourceSystemId`|String|The source system ID associated with a patient record.|Optional|53.0|
|`telecom`|[FHIR Contact Point Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-fhir-contact-point.md)[]|Contact details of the patient, such as phone numbers and email addresses. These contact details are stored as Contact​Point​Phone records that reference the patient records using their `Contact​Point​Phone​.ParentId` field.|Optional|53.0|

## Response Body for POST

[Patient Upsert Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-patient-upsert-output.md)

## Response Body for PUT

[Patient Update Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-patient-update-output.md)

