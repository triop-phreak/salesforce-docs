---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 954915b05066532e1cc9091627bcfbe157c19fe6a1c315b6edcca87dfbf58398
title: Survey NPS Question Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/responses/surveys-responses-survey-nps-question-output-unauth-apis.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-responses-survey-nps-question-output-unauth-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc1d278680a4ac94ef230b5d0e1b2ff53625e306058878e6604860ab4c0c8d0b
products:
  - Feedback Management
---

# Survey NPS Question Output

Output representation of the details of the NPS question on the survey page.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`description`|String|Description for the survey question.|v1|
|`isResponse​Required`|Boolean|Indicates whether the response to the question is mandatory.|v1|
|`label`|String|Label of the survey question.|v1|
|`maxScale`|Integer|Maximum score that participants can select for an NPS question in the survey.|v1|
|`minScale`|Integer|Minimum score that participants can select for an NPS question in the survey.|v1|
|`name`|String|API name of the survey question.|v1|
|`questionType`|String|Type of survey question.|v1|
|`responseData​Type`|String|Data type of the survey question.|v1|
|`responseValue`|Integer|Value of the response to an NPS question in a survey.|v1|

