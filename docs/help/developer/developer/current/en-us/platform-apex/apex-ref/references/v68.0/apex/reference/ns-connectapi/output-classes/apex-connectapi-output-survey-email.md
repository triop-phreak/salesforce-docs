---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91f72e67a22a870e3e1597f5848752ce5218dfcb5d068d65e1e35fdce733f466
title: ConnectApi.SurveyInvitationEmailOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-survey-email.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-survey-email.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c52af8ac5fe3750ae98fa90dbe6f83f3dca591085b99a54544bcb1ee4d7f22f
products:
  - Salesforce Platform
---

# ConnectApi.SurveyInvitationEmailOutput

Survey invitation email.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errorCode`|Integer|Error code for the failed call.|50.0|
|`errorMessage`|String|Details explaining why the call failed.|50.0|
|`status`|[`ConnectApi.​SurveyEmailStatus​Enum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisurveyemailstatusenum)|Status of a survey invitation email. Values are:<ul><li>`Failed`—The survey invitation email wasn't sent.</li><li>`Queued`—The survey invitation email is queued for sending.</li></ul>|50.0|

