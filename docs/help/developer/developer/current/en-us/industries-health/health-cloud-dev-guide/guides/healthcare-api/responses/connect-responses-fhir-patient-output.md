---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3358208e8b0dec5f8b1e547117b3ed0ed165c75c5b3f5a6d5478aca6d0979160
title: FHIR Patient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-fhir-patient-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-patient-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c79a0553fe34970c33866786ca62d9e035420c00d75c6cfc132a170165eff1e7
products:
  - Life Sciences
---

# FHIR Patient

The output representation of the patient stored in Salesforce, as specified in the input request.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`active`|Boolean|Indicates whether the patient is active or not.|Small,53.0|53.0|
|`additional​Information`|[Custom Field Value Output](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-custom-field-value-output.md)[]|The data stored in any custom fields as specified in the input request.|Small, 53.0|53.0|
|`address`|[FHIR AddresOutput](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-address-output.md)[]|The addresses of the patient, stored as contact point address records.|Small, 53.0|53.0|
|`birthDate`|String|The date of birth of the patient, recorded in Date format.|Small, 53.0|53.0|
|`communication`|[Patient Communication Language](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-patient-communication-language-output.md)[]|The languages of communication associated with the patient, recorded in the PersonLanguage object.|Small, 53.0|53.0|
|`contact`|[Patient Contact Party](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-patient-contact-party-output.md)[]|The contact party associated with the patient record. Contacts are connected to patients using a Contact​Contact​Relation__c junction record.|Small, 53.0|53.0|
|`deceasedDateTime`|String|The date and time of the patient’s death.|Small, 53.0|53.0|
|`gender`|String|The gender of the patient.|Small, 53.0|53.0|
|`general​Practitioner`|[FHIR Reference](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-reference-output.md)[]|The practitioner associated with the patient. Practitioners are connected to patients using a Contact​Contact​Relation__c junction record​.|Small, 53.0|53.0|
|`identifier`|[FHIR Identifier](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-identifier-output.md)[]|The identifier information for the patient, stored as Identifier records that reference the patient record using their `Identifier​.Parent​RecordId` field.|Small, 53.0|53.0|
|`managing​Organisation`|[FHIR Reference](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-reference-output.md)|The organization that manages the patient recorded. Managing organizations are connected to patients using the Account​Contact​Relation​ junction object​.|Small, 53.0|53.0|
|`maritalStatus`|String|The current marital status of the patient.|Small, 53.0|53.0|
|`message`|String|A message with any errors that can encounter while processing the request.|Small, 53.0|53.0|
|`multipleBirthInteger`|Integer|The birth order of the patient in a multiple-birth event.|Small, 53.0|53.0|
|`name`|[FHIR Human Name](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-human-name-output.md)[]|The person name of the patient.|Small, 53.0|53.0|
|`salesforceId`|String|The Salesforce ID of the Person Account record that represents the patient.|Small, 53.0|53.0|
|`sourceSystemId`|String|The record identifier of the patient’s record in its source system.|Small, 53.0|53.0|
|`telecom`|[FHIR Contact Point](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-contact-point-output.md)[]|The contact details of the patient. For example, phone numbers and email addresses.|Small, 53.0|53.0|

