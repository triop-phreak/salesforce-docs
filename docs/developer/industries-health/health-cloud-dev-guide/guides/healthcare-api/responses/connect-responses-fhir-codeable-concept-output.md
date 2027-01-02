---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7854ad5405ce01ce53c57fda4f9ef786311173db2164bc79243d8e9ba670d193
title: FHIR Codeable Concept
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-fhir-codeable-concept-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-codeable-concept-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0ea203aabbc5dbc166bae44be1fdef712ca21334d57e924861c5504d7615590
products:
  - Life Sciences
---

# FHIR Codeable Concept

The output representation of the Code Set Bundle records created to represent a codeableConcept value.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`additional​Information`|[Custom Field Value](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-custom-field-value-output.md)[]|The data stored in any custom fields as specified in the input request.|Small, 53.0|53.0|
|`coding`|[.FHIR Coding](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-coding-output.md)[]|The code set records created to represent the codings specified in the [codeableConcept](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/requests/connect-requests-fhir-codeable-concept.md) input.|Small, 53.0|53.0|
|`hash`|String|The unique code set bundle key that represents the combination of code sets included in the code set bundle.|Small, 53.0|53.0|
|`message`|String|A message with any errors that can encounter while processing the request.|Small, 53.0|53.0|
|`salesforceId`|String|The Salesforce ID of the code set bundle records created in Salesforce to store the codeableConcept values.|Small, 53.0|53.0|
|`text`|String|The human-readable textual representation of the concept, as specified in the codeableConcept request.|Small, 53.0|53.0|

