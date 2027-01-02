---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60b9ca31e8c64456b7e9615b5fe29035564dc15686c86846e3b0e15aebbfb950
title: FHIR Contact Point
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-fhir-contact-point-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-contact-point-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c631175034845b2b334ab754630d8979659098b97d9fb8ba10fefa259829fdc5
products:
  - Life Sciences
---

# FHIR Contact Point

The output representation of contact details stored as a ContactPointPhone record.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`additional​Information`|[Custom Field Value](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-custom-field-value-output.md)[]|The data stored in any custom fields as specified in the input request.|Small, 53.0|53.0|
|`message`|String|A message with any errors that can encounter while processing the request.|Small, 53.0|53.0|
|`periodEnd`|String|The date until when a contact detail is active.|Small, 53.0|53.0|
|`periodStart`|String|The date from when a contact detail is active.|Small, 53.0|53.0|
|`rank`|Integer|The preferred order in which the patient’s contact details are to be used.|Small, 53.0|53.0|
|`salesforceId`|String|The Salesforce ID of the record created to store the contact detail.|Small, 53.0|53.0|
|`system`|String|The communication system associated with a contact detail. For example, phone and email.|Small, 53.0|53.0|
|`use`|String|The usage type of the contact detail.|Small, 53.0|53.0|
|`value`|String|The contact number or email address stored in the `Contact​Point​Phone​.Telephone​Number`. `Contact​Point​Phone​.Area​Code`, `Contact​Point​Phone​.Extension​Number`, and `Contact.​Email` fields.|Small, 53.0|53.0|

