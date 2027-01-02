---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53851ab96677749b92261b39b02ee1120df06f687a386ab21e35003eeb36169e
title: Survey Selection Question Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/responses/surveys-responses-survey-selection-question-output-unauth-apis.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-responses-survey-selection-question-output-unauth-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d15e6b89fce72a9e3eb4ccf42dc025a4395aa1c268797c9a660ac24c1de0d4d
products:
  - Feedback Management
---

# Survey Selection Question Output

Output representation of the details of the boolean, rating, single-selection, or multiple-selection question on the survey page.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`description`|String|Description for the survey question.|v1|
|`isResponse​Required`|Boolean|Indicates whether the response to the question is mandatory.|v1|
|`label`|String|Label of the survey question.|v1|
|`name`|String|API name of the survey question.|v1|
|`questionChoices`|[Survey Selection Question Choice Output](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-responses-survey-selection-question-choice-output-unauth-apis.md)[]|Choices that are available for a boolean, rating, single-selection, or multiple-selection question in a survey.|v1|
|`questionType`|String|Type of survey question.|v1|
|`responseData​Type`|String|Data type of the survey question.|v1|
|`responseValues`|String[]|List of survey response values for a selected question.|v1|

