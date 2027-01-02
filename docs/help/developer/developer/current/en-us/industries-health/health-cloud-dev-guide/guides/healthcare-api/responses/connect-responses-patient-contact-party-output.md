---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 680d653cd05aa41c56647c20c97ed1c80a7749d4c1d2e839a98797ce945c90f0
title: Patient Contact Party
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-patient-contact-party-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-patient-contact-party-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a61a1f9afd424b70477219f37930aeef4a51984ca17ec46ad526afbdfbce8e3
products:
  - Life Sciences
---

# Patient Contact Party

The output representation of contact parties associated with a patient.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`additional​Information`|[Custom Field Value](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-custom-field-value-output.md)[]|The data stored in any custom fields as specified in the input request.|Small, 53.0|53.0|
|`address`|[FHIR Address](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-address-output.md)|The address associated with the contact party, stored as ContactPointAddress records.|Small, 53.0|53.0|
|`contactContact​RelationId`|String|The Salesforce ID of the junction record that connects the patient and the contact party.|Small, 53.0|53.0|
|`gender`|String|The gender of the contact party.|Small, 53.0|53.0|
|`message`|String|A message with any errors that can encounter while processing the request.|Small, 53.0|53.0|
|`name`|[FHIR Human Name](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-human-name-output.md)|The names of the contact party, specified as PersonName records.|Small, 53.0|53.0|
|`organisation`|[FHIR Reference](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-reference-output.md)|The organization associated with the contact party.|Small, 53.0|53.0|
|`periodEnd`|String|The date until when the person is a valid contact for the patient.|Small, 53.0|53.0|
|`periodStart`|String|The date from when the person is a valid contact for the patient.|Small, 53.0|53.0|
|`relationship`|[FHIR Codeable Concept](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-codeable-concept-output.md)|The type of relationship between the contact party and the patient, specified with Reciprocal Role records.|Small, 53.0|53.0|
|`salesforceId`|String|The Salesforce ID of the Person Account record that represents the contact party.|Small, 53.0|53.0|
|`telecom`|[FHIR Contact Point](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-contact-point-output.md)[]|The contact details of the contact party. For example, phone numbers and email addresses.|Small, 53.0|53.0|

