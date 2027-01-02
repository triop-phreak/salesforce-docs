---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7feb0e87caf1f48fc5f0009d092089b9f10b1a4788f99114c21644d6bd2471d5
title: Survey Integer Question Response Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/requests/surveys-requests-survey-integer-question-response-input-unauth-apis.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-requests-survey-integer-question-response-input-unauth-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1967cc79c15c250320d3a0fa9bce4f6bd76e419d1aafeea0a1fff9e327797e5f
products:
  - Feedback Management
---

# Survey Integer Question Response Input

Input representation of the details of the response to an NPS question on the survey page.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`name`|String|The API name of survey question.|Required|v1|
|`questionType`|String|The type of survey question.|Required|v1|
|`responseValue`|Integer|The value of a response to an NPS question in a survey.|Required|v1|

