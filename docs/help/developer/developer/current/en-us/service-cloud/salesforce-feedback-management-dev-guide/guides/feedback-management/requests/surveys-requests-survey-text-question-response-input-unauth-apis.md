---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d7f61cf4ee2e671941ba2f82348e0a088a9290b9942051c98501a2c7d1b9848
title: Survey Text Question Response Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/requests/surveys-requests-survey-text-question-response-input-unauth-apis.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-requests-survey-text-question-response-input-unauth-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bff20cdaaf354b841cbe9a0b5aa3572590fa56dded49904f719e9afc2c7884b
products:
  - Feedback Management
---

# Survey Text Question Response Input

The details of the response to a short-text or a long-text question on the survey page.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`name`|String|The API name of survey question.|Required|v1|
|`questionType`|String|The type of survey question.|Required|v1|
|`responseValue`|String|The value of a response to a short-text or long-text question in a survey.|Required|v1|

