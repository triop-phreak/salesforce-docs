---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcbd09dd25460b52f8c2947cb05dc7665613547bbfb1dd7e995b6d877e77c8e1
title: Survey Text Question Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/responses/surveys-responses-survey-text-question-output-unauth-apis.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-responses-survey-text-question-output-unauth-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7945acdb2031246ab380a6c02375fb8acadccd50a6a5a5d9583c873084d0ed58
products:
  - Feedback Management
---

# Survey Text Question Output

Output representation of the details of the text question on the survey page.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`description`|String|Description for the survey question.|v1|
|`isResponse​Required`|Boolean|Indicates whether the response to the question is mandatory (`true`) or not (`false`).|v1|
|`label`|String|Label of the survey question.|v1|
|`name`|String|API name of the survey question.|v1|
|`questionType`|String|Type of survey question.|v1|
|`responseData​Type`|String|Data type of the survey question.|v1|
|`responseValue`|String|Value of the response to a long-text question in a survey.|v1|

