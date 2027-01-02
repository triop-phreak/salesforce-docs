---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf44cfe2209f9f75248631eca81b1a3d05d27b9c98b4a5dd90db7e28f44f4a46
title: Survey Detail Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/responses/connect-responses-survey-detail-output.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-responses-survey-detail-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd71487b4d05f688cf3c0380c060c0afb514f9eb013d15cc6dc4b173aad2478c
products:
  - Feedback Management
---

# Survey Detail Output

Output representation of the details of the survey.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`label`|String|The label of the survey.|Small, 56.0|56.0|
|`name`|String|The API name of the survey.|Small, 56.0|56.0|
|`surveyPage`|[Survey Question Page Output](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-responses-survey-question-page-output.md) OR  [Survey Thank You Page Output](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-responses-survey-thank-you-page-output.md)|The details of the question or thank you page in the survey.|Small, 56.0|56.0|
|`versionLabel`|String|The label of the survey version.|Small, 56.0|56.0|
|`versionNumber`|Integer|The version number of the survey.|Small, 56.0|56.0|

