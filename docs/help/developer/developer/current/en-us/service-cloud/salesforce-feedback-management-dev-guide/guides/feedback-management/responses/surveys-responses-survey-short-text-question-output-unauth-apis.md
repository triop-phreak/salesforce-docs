---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f7f0cd78e2c96b5e04c6ce3caadb9d211487ea9dca9bfce26269e0fd9a80e86
title: Survey Short-Text Question Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/responses/surveys-responses-survey-short-text-question-output-unauth-apis.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-responses-survey-short-text-question-output-unauth-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a08a99f14651408bdb07f90ccfe5cc698079ad3d755e337fbfaa0e3b744174a1
products:
  - Feedback Management
---

# Survey Short-Text Question Output

Output representation of the details of the short-text question on the survey page.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`description`|String|Description for the survey question.|v1|
|`isResponse​Required`|Boolean|Indicates whether the response to the question is mandatory (`true`) or not (`false`).|v1|
|`label`|String|Label of the survey question.|v1|
|`name`|String|API name of the survey question.|v1|
|`questionType`|String|Type of survey question.|v1|
|`responseData​Type`|String|Data type of the survey question.|v1|
|`responseValue`|String|Value of the response to a short-text question in a survey.|v1|
|`validation​Formula`|String|Validation regex for the short text question.|v1|

