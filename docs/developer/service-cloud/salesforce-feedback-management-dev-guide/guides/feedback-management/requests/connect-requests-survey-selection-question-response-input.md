---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1246e6c9789a39ba413cd46bf6539755f7a1c585c6aa81d844bd53fa7527f6d8
title: Survey Selection Question Response Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/requests/connect-requests-survey-selection-question-response-input.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-requests-survey-selection-question-response-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a74e4923ca3b29917d8401e7f25a39c2c8e9f4ccf7fb7a01dda66e8e4c9b565
products:
  - Feedback Management
---

# Survey Selection Question Response Input

Input representation of the details of the response to a boolean, rating, single selection, or a multiple selection question on the survey page.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`name`|String|The API name of survey question.|Required|56.0|
|`questionType`|String|The type of survey question.|Required|56.0|
|`responses`|[Survey Selection Question Choice Input](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-requests-survey-selection-question-choice-input.md)[]|The responses to a Boolean, rating, single selection, or multiple selection question in a survey.|Required|56.0|

