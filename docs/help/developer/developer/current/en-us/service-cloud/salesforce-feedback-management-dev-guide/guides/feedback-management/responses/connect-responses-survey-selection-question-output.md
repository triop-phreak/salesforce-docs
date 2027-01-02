---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c40c1802db67543e2e0838647f43ee07e30663bed188bbd4b110ef1fe02f2e1f
title: Survey Selection Question Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/responses/connect-responses-survey-selection-question-output.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-responses-survey-selection-question-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5973943a76bf9d1189d859275719fbb4c1b9c27806ff1023a1c5caf2eab834c2
products:
  - Feedback Management
---

# Survey Selection Question Output

Output representation of the details of the boolean, rating, single-selection, or multiple-selection question on the survey page.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`description`|String|Description for the survey question.|Small, 56.0|56.0|
|`isResponse​Required`|Boolean|Indicates whether the response to the question is mandatory.|Small, 56.0|56.0|
|`label`|String|Label of the survey question.|Small, 56.0|56.0|
|`maxChoices​Allowed`|Integer|Maximum number of choices for a multiple-choice question.|Small, 65.0|65.0|
|`name`|String|API name of the survey question.|Small, 56.0|56.0|
|`questionChoices`|[Survey Selection Question Choice Output](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-responses-survey-selection-question-choice-output.md)[]|Choices that are available for a boolean, rating, single-selection, or multiple-selection question in a survey.|Small, 56.0|56.0|
|`questionType`|String|Type of survey question.|Small, 56.0|56.0|
|`responseData​Type`|String|Data type of the survey question.|Small, 56.0|56.0|
|`responseValues`|String[]|List of survey response values for a selected question.|Small, 57.0|57.0|

