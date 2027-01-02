---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3889c04af705492e4767acf223e7d6aa0bd0df5d7d9b5ee9dd8d7ad31853a628
title: FHIR Coding
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-fhir-coding-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-coding-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdf22d1d69b84c0988cb31772b3f8523542e9949cb66848d8b8e111d6c5bd65f
products:
  - Life Sciences
---

# FHIR Coding

The output representation of the Code Set records created to represent a Coding value.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`additional​Information`|[Custom Field Value](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-custom-field-value-output.md)[]|The data stored in any custom fields as specified in the input request.|Small, 53.0|53.0|
|`code`|String|The industry-defined code that represents a concept, and is defined by a system and its version.|Small, 53.0|53.0|
|`display`|String|The human-readable textural representation of the concept represented by the code.|Small, 53.0|53.0|
|`endDate`|String|The date until when the code set is valid.|Small, 53.0|53.0|
|`hash`|String|The unique code set key associated with the code set record.|Small, 53.0|53.0|
|`isActive`|Boolean|Indicates whether the code set is active or not.|Small, 53.0|53.0|
|`message`|String|A message with any errors that can encounter while processing the request.|Small, 53.0|53.0|
|`salesforceId`|String|The Salesforce ID of the code set record created to store a coding value.|Small, 53.0|53.0|
|`startDate`|String|The date from when the code set is valid.|Small, 53.0|53.0|
|`system`|String|The terminology system that defines the meaning of the code set.|Small, 53.0|53.0|
|`use`|String|The code set usage type associated with the code set record, stored as a picklist value.|Small, 53.0|53.0|
|`userSelected`|Boolean|Indicates whether the code was selected directly by the user and is intended to be the primary code for the concept.|Small, 53.0|53.0|
|`version`|String|The version of the system that defines a code set.|Small, 53.0|53.0|

