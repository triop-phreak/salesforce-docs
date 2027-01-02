---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 056519b023d3539a1d2765a3acec1290988001b9abb58ae0e5aa1b905494bbd3
title: Patient Get
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-patient-get-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-patient-get-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9afcbd7642b09ba8ea69db3e544e895a8b6c5746dba109d380764366bb69dced
products:
  - Life Sciences
---

# Patient Get

Output representation of details of a patient record.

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
  "sourceSystemId":"567890",
  "deceasedDateTime": "2023-02-10T10:40:13.000Z",
  "salesforceId":"0NBRM0000004CGx4AM",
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

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`active`|Boolean|Indicates whether the patient record is active or not.|Small, 53.0|53.0|
|`address`|[FHIR Address](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-address-output.md)[]|The addresses of the patient, stored as contact point address records.|Small, 53.0|53.0|
|`birthDate`|String|The date of birth of the patient, recorded in Date format.|Small, 53.0|53.0|
|`communication`|[Patient Communication Language](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-patient-communication-language-output.md)[]|The languages of communication associated with the patient, recorded in the PersonLanguage object.|Small, 53.0|53.0|
|`contact`|[Patient Contact Party](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-patient-contact-party-output.md)[]|The contact party associated with the patient record. Contacts are connected to patients using a Contact​Contact​Relation__c junction record.|Small, 53.0|53.0|
|`deceasedDateTime`|String|The date and time of the patient’s death.|Small, 53.0|53.0|
|`gender`|String|The gender of the patient.|Small, 53.0|53.0|
|`general​Practitioner`|[FHIR Reference](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-reference-output.md)[]|The practitioner associated with the patient. Practitioners are connected to patients using a Contact​Contact​Relation__c junction record​.|Small, 53.0|53.0|
|`identifier`|[FHIR Identifier](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-identifier-output.md)[]|The identifier information for the patient, stored as Identifier records that reference the patient record using their `Identifier​.Parent​RecordId` field.|Small, 53.0|53.0|
|`managing​Organisation`|[FHIR Reference](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-reference-output.md)[]|The organization that manages the patient recorded. Managing organizations are connected to patients using the Account​Contact​Relation​ junction object​.|Small, 53.0|53.0|
|`maritalStatus`|String|The current marital status of the patient.|Small, 53.0|53.0|
|`message`|String|A message with any errors that can have been encountered while processing the request.|Small, 53.0|53.0|
|`multiple​BirthInteger`|Integer|The birth order of the patient in a multiple-birth event.|Small, 53.0|53.0|
|`name`|[FHIR Human Name](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-human-name-output.md)[]|The person name of the patient.|Small, 53.0|53.0|
|`resourceType`|String|Reserved for future use.|Small, 53.0|53.0|
|`salesforceId`|String|The Salesforce ID of the Person Account record that represents the patient.|Small, 53.0|53.0|
|`sourceSystemId`|String|The record identifier of the patient’s record in its source system.|Small, 53.0|53.0|
|`telecom`|[FHIR Contact Point](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-contact-point-output.md)[]|The contact details of the patient, including phone numbers and email addresses.|Small, 53.0|53.0|

