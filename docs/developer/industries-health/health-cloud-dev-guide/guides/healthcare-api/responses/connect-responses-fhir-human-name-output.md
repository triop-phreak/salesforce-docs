---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37fdac537b260fb03149147958f130d4a5d7379ac24c0f432bc5b0628f4f7b21
title: FHIR Human Name
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-fhir-human-name-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-human-name-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d3fdff490989a3580b4d6e1b3b25f3b6fd5b22450ba6bad2137fc072ebb4f2f
products:
  - Life Sciences
---

# FHIR Human Name

The output representation of a PersonName record created to represent a humanName value.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`additional​Information`|[Custom Field Value](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-custom-field-value-output.md)[]|The data stored in any custom fields as specified in the input request.|Small, 53.0|53.0|
|`family`|String|The family name of the patient. This field stores a combination of the person’s middle and last names.|Small, 53.0|53.0|
|`given`|String|The first name of the person.|Small, 53.0|53.0|
|`message`|String|A message with any errors that can encounter while processing the request.|Small, 53.0|53.0|
|`periodEnd`|String|The date until when the name is active.|Small, 53.0|53.0|
|`periodStart`|String|The date from when the name is active.|Small, 53.0|53.0|
|`prefix`|String|The prefix attached to the person’s name.|Small, 53.0|53.0|
|`salesforceId`|String|The Salesforce ID of the PersonName record created to store the humanName value.|Small, 53.0|53.0|
|`sourceSystem`|String|The source system from where the PersonName record was brought into Salesforce.|Small, 53.0|53.0|
|`sourceSystemId`|String|The identifier of the person name record in its source system.|Small, 53.0|53.0|
|`sourceSystem​ModifiedDate`|String|The date and time when the person name record was last modified in its source system.|Small, 53.0|53.0|
|`suffix`|String|The suffix attached to the person’s name.|Small, 53.0|53.0|
|`text`|String|The full name of the person.|Small, 53.0|53.0|
|`use`|String|The type of use the name is meant for. For example, temp, official, or alias.|Small, 53.0|53.0|

