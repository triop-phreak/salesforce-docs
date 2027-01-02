---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88b5b918065a71d27a04b60abdf415488f8ccb4409b2f65fc369f23f8976a926
title: Survey Integer Question Response Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/requests/connect-requests-survey-integer-question-response-input.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-requests-survey-integer-question-response-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6743293467972feaafeee1a1b2f8a8a00633bc90dae4119db928439eaaa4710
products:
  - Feedback Management
---

# Survey Integer Question Response Input

Input representation of the details of the response to an NPS question on the survey page.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`name`|String|The API name of survey question.|Required|56.0|
|`questionType`|String|The type of survey question.|Required|56.0|
|`responseValue`|Integer|The value of a response to an NPS question in a survey.|Required|56.0|

