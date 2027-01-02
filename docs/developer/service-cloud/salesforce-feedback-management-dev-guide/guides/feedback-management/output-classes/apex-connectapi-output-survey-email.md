---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ed39162e5be0649422c739710a772ac1308341cd2078e1696a01aef61402ac5
title: ConnectApi.SurveyInvitationEmailOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/output-classes/apex-connectapi-output-survey-email.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/apex-connectapi-output-survey-email.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 418798530a9b8b0a5d8cb44a386499864c0265040d4bf4fa83d0665f2ac5efa4
products:
  - Feedback Management
---

# ConnectApi.SurveyInvitationEmailOutput

Survey invitation email.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errorCode`|Integer|Error code for the failed call.|50.0|
|`errorMessage`|String|Details explaining why the call failed.|50.0|
|`status`|`ConnectApi.SurveyEmailStatusEnum`|Status of a survey invitation email. Values are:<ul><li>`Failed`—The survey invitation email wasn't sent.</li><li>`Queued`—The survey invitation email is queued for sending.</li></ul>|50.0|

