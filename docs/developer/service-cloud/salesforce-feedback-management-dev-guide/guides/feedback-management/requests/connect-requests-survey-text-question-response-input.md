---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe1144dfb1b2e593dbf7db600bd26b863cff4547bc80d2b09acc6f456f8a160e
title: Survey Text Question Response Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/requests/connect-requests-survey-text-question-response-input.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-requests-survey-text-question-response-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddbc9892e9c32f6ab4efdd0d979ce3ffee7ff5a288844df7ba72f81ecf12cea4
products:
  - Feedback Management
---

# Survey Text Question Response Input

The details of the response to a short-text or a long-text question on the survey page.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`name`|String|The API name of survey question.|Required|56.0|
|`questionType`|String|The type of survey question.|Required|56.0|
|`responseValue`|String|The value of a response to a short-text or long-text question in a survey.|Required|56.0|

