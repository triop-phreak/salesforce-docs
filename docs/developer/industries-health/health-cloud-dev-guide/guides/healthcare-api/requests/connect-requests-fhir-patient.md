---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3e788589c60c8aa33dd87d7c5990963af46f774f2b73ac5636fc067c3231cc8
title: FHIR Patient Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-fhir-patient.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-patient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00adcfb6443ad1d17aafac7659a81ca49749975b3dee26fcb1a26fcb3a586b0c
products:
  - Life Sciences
---

# FHIR Patient Input

Input representation for the FHIR patient resource.

The Patient FHIR resource maps to the [Patient](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/mappings-fhir/map-fhir-patient.md) objects in Salesforce​. Patients are modeled using Person Accounts.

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
|`additional​Information`|[Custom Field Value Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-custom-field-value.md)[]|Adds additional information to any fields not mapped in this API.|Optional|53.0|
|`address`|[FHIR Address Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-address.md)[]|The address of the patient.|Optional|53.0|
|`birthDate`|String|The date of birth of the patient.|Optional|53.0|
|`communication`|[Patient Communication Language Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-patient-communication-language.md)[]|The languages of communication associated with the patient.|Optional|53.0|
|`contact`|[Contact Party For Patient Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-patient-contact-party.md)[]|The contact associated with the patient record, modeled as a person account. Contacts are connected to patients using the Contact​Contact​Relation__c junction object.|Optional|53.0|
|`deceased​​​DateTime`|String|The date and time of the patient’s death.|Optional|53.0|
|`gender`|String|The gender of the patient.|Optional|53.0|
|`general​Practitioner`|[FHIR Reference Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-reference.md)[]|The practitioners associated with the patient, modeled as either person accounts or Contacts and HealthcareProvider records. Practitioners are connected to patients using the Contact​Contact​Relation__c junction object​.|Optional|53.0|
|`identifier`|[FHIR Identifier Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-identifier.md)[]|The identifier information for the patient, stored as Identifier records that reference the patient record using their `Identifier​.Parent​RecordId` field.|Optional|53.0|
|`managing​Organisation`|[FHIR Reference Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-reference.md)|The organization that manages the patient record, referenced using a lookup to the Account object. Managing organizations are connected to patients using the Account​Contact​Relation​ junction object​.|Optional|53.0|
|`maritalStatus`|String|The current marital status of the patient.|Optional|53.0|
|`multiple​BirthInteger`|Integer|The birth order of the patient, in the event that the patient was a part of a multiple birth event.|Optional|53.0|
|`name`|[FHIR Human Name Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-human-name.md)[]|The names of the patient, stored as a PersonName record.|Optional|53.0|
|`sourceSystemId`|String|The source system ID associated with a patient record.|Optional|53.0|
|`telecom`|[FHIR Contact Point Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-contact-point.md)[]|Contact details of the patient, such as phone numbers and email addresses. These contact details are stored as Contact​Point​Phone records that reference the patient records using their `Contact​Point​Phone​.ParentId` field.|Optional|53.0|

