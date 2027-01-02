---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d406904d42f8de7f31587a98ca8add2c544a7e0807f18cde4a5e22863c95065
title: Survey Thank You Page Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/responses/surveys-responses-survey-thank-you-page-output-unauth-apis.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-responses-survey-thank-you-page-output-unauth-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53e0f46c057e5ab5ecdb22604858dd8e1acee382d1387c4e9f7cc3092288ff0b
products:
  - Feedback Management
---

# Survey Thank You Page Output

Output representation of the details of the Thank You page in the survey.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`label`|String|The label of the survey page.|v1|
|`message​Description`|String|The description for a message on the Thank You page in the survey.|v1|
|`name`|String|The API name of the survey page.|v1|
|`redirectUrl`|String|The URL that respondents are automatically redirected to after completing the survey.|v1|
|`thankYouMessage`|String|The thank you message of the Thank You page in the survey.|v1|
|`urlButtons`|[Survey URL Buttons Output](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-responses-survey-u-r-l-buttons-output-unauth-apis.md)[]|The buttons on the Thank You page which respondents select to navigate to URLs.|v1|

