---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b96059a59da0862659194a7e56e24ffd490772c7aa4254c2909b3a54a1488b0a
title: Survey Selection Question Response Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/requests/surveys-requests-survey-selection-question-response-input-unauth-apis.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-requests-survey-selection-question-response-input-unauth-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1ab0c7107be5a50a6506d616ad33ec1869e4333197d3b5512013e99c03d1d5d
products:
  - Feedback Management
---

# Survey Selection Question Response Input

Input representation of the details of the response to a boolean, rating, single selection, or a multiple selection question on the survey page.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`name`|String|The API name of survey question.|Required|v1|
|`questionType`|String|The type of survey question.|Required|v1|
|`responses`|[Survey Selection Question Choice Input](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-requests-survey-selection-question-choice-input-unauth-apis.md)[]|The responses to a Boolean, rating, single selection, or multiple selection question in a survey.|Required|v1|

