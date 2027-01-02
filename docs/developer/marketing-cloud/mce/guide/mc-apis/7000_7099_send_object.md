---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 533211aaadfb350dbbc363f28c52fd684b5aec435f01390999691f9031be2dc3
title: 7000–7099 Send Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/7000_7099_send_object.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/7000_7099_send_object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 784be99bc4665fc0f43f8e00e3b04091aeb8234cec3f80b409519f526f59d449
products:
  - Marketing Cloud Engagement
---
# 7000–7099 Send Object

| Error | Type                 | Message                                                                                      | Resolution                                                                                                                                                                                                                  |
| ----- | -------------------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 7000  | Validation           | Email failed validation: [validation error]                                                  | This error occurs when the email does not contain one of the required elements: An unsubscribe link, A physical mailing address, or Correct syntax for attributes. To correct this error, add the missing required element. |
| 7001  | Validation           | An email ID, Partner Key, or body must be specified                                          | Specify an identifier for an existing email (ID or PartnerKey) or specify a body for a new email.                                                                                                                           |
| 7002  | Validation           | A list must be specified                                                                     | Specify an identifier for an existing list (ID or PartnerKey) or specify subscribers for a new list.                                                                                                                        |
| 7003  | System               | No lists were created to send to                                                             | Log the error and contact Salesforce Customer Support.                                                                                                                                                                      |
| 7004  | System or Validation | Error creating/updating lists. List creations failed: [error message]                        | Log the error and contact Salesforce Customer Support.                                                                                                                                                                      |
| 7005  | Validation           | Invalid E-mail partner key: [PartnerKey]                                                     | Log the error and ensure the correct PartnerKey is set on the Email object.                                                                                                                                                 |
| 7006  | System or Validation | <ul><li>Email Creation Failed</li><li>Email Creation Failed: [Email Error Message]</li></ul> | <ul><li>Check the properties of the email</li><li>This message is generic, therefore it is recommended to create the Email object prior to creating the Send object.</li></ul>                                              |
| 7007  | System               | Unable to load email                                                                         | Log the error and contact Salesforce Customer Support.                                                                                                                                                                      |
| 7008  | System               | Job Creation Failed                                                                          | Log the error and contact Salesforce Customer Support.                                                                                                                                                                      |
| 7009  |                      | Send Job Creation Failure                                                                    |                                                                                                                                                                                                                             |
| 7010  |                      | Send Account Status Failure                                                                  |                                                                                                                                                                                                                             |
