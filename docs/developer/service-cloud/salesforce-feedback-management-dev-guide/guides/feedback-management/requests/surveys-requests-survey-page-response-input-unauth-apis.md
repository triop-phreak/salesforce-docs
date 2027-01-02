---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fabd197bec7324fa686a8e9e171e51d3bb33706bda75f25c59101491f62bac5
title: Survey Page Response Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/requests/surveys-requests-survey-page-response-input-unauth-apis.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-requests-survey-page-response-input-unauth-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eca47ecf73421d211fd666365ffa2ee14213925b2434f6b2770d303fd65ffd82
products:
  - Feedback Management
---

# Survey Page Response Input

Input representation of the details of the response to a survey page.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`name`|String|The API name of the survey page. Reserved for future use.|Optional|v1|
|`questionResponses`|Various|The responses to the survey questions on the page.<ul><li>NPS Question Type—See [Survey Integer Question Response Input](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-requests-survey-integer-question-response-input-unauth-apis.md).</li><li>Selection Question Type—See [Survey Selection Question Response Input](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-requests-survey-selection-question-response-input-unauth-apis.md).</li><li>Short Text or Long Text Question Type—See [Survey Text Question Response Input](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-requests-survey-text-question-response-input-unauth-apis.md).</li><li>Other Question Type—See [Survey Question Response Input](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-requests-survey-question-response-input-unauth-apis.md).</li></ul>|Required|v1|

