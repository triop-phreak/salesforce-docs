---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6447b80ff5dce252d5a3febfd51241978f764a9835defb5d610823b720fe55d
title: Survey Detail Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/responses/surveys-responses-survey-detail-output-unauth-apis.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-responses-survey-detail-output-unauth-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 206a750d7606c3617bfbbe18cc75c1b1a5d4e8b34cd1858137b6ef5fd0ac2a7f
products:
  - Feedback Management
---

# Survey Detail Output

Output representation of the details of the survey.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`label`|String|The label of the survey.|v1|
|`name`|String|The API name of the survey.|v1|
|`surveyPage`|[Survey Question Page Output](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-responses-survey-question-page-output-unauth-apis.md) OR  [Survey Thank You Page Output](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-responses-survey-thank-you-page-output-unauth-apis.md)|The details of the question or thank you page in the survey.|v1|
|`versionLabel`|String|The label of the survey version.|v1|
|`versionNumber`|Integer|The version number of the survey.|v1|

