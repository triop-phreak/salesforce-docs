---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73001f8b935fb5de9a482eb604d8b7c3936d5dde1a2626aba987c32882516415
title: Survey Page Response Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/requests/connect-requests-survey-page-response-input.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-requests-survey-page-response-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 797ca9e63f9321cb77c5f3dd46c7fb21b04ad80435458b66564154ac0350d2a2
products:
  - Feedback Management
---

# Survey Page Response Input

Input representation of the details of the response to a survey page.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`name`|String|The API name of the survey page. Reserved for future use.|Optional|56.0|
|`questionResponses`|Various|The responses to the survey questions on the page.<ul><li>NPS Question Type—See [Survey Integer Question Response Input](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-requests-survey-integer-question-response-input.md).</li><li>Selection Question Type—See [Survey Selection Question Response Input](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-requests-survey-selection-question-response-input.md).</li><li>Short Text or Long Text Question Type—See [Survey Text Question Response Input](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-requests-survey-text-question-response-input.md).</li><li>Other Question Type—See [Survey Question Response Input](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-requests-survey-question-response-input.md).</li></ul>|Required|56.0|

