---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5fb25218784b47e228e638dd5e1632bb654b8996ac8e16ff95427e656d845e2
title: Question Response Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-question-response-output.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-question-response-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2957c745efe827b4424948dc85143707c69b0b8cd95dc9fbd267019239cf8d30
products:
  - Health
---

# Question Response Output

Contains the response values and assessment metadata for a single question.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`assessment​Details`|[Assessment Details Output](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-assessment-details-output.md)|Details of the assessment record, including name, ID, and timestamps.|Small, 66.0|66.0|
|`parent​Question​Identifier`|String|The identifier of the parent question, if applicable.|Small, 66.0|66.0|
|`previous​Responses`|[Response Value Output[]](connect-responses-response-value-output.md)|The list of response values provided for the specific question.|Small, 66.0|66.0|
|`question​Identifier`|String|The unique identifier of the assessment question.|Small, 66.0|66.0|

