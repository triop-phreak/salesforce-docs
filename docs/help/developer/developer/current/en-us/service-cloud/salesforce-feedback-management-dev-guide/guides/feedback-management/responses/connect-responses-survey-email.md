---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a01a1794aa4fa6233f4a0e77736f84a2ad1c0a855e9ba65ef4f8b00ad3b9d225
title: Survey Email
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/responses/connect-responses-survey-email.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-responses-survey-email.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e8a68048b4e86c92fa5eb2391e4803ab595ff537c76f8094fdf43a75fefaebf
products:
  - Feedback Management
---

# Survey Email

Survey invitation email response.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errorCode`|Integer|Error code for the failed call.|50.0|
|`errorMessage`|String|Details explaining why the call failed.|50.0|
|`status`|`ConnectApi.​SurveyEmailStatus​Enum`|Status of a survey invitation email. Values are:<ul><li>`Failed`—The survey invitation email wasn't sent.</li><li>`Queued`—The survey invitation email is queued for sending.</li></ul>|50.0|

