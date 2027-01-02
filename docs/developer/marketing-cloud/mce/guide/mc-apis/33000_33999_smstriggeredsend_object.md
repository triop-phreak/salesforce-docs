---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3ba243ec25e51b7182520a3bde24ee2f882af336d730cca7a9a09280ce41b56
title: 33000-33999 SMSTriggeredSend Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/33000_33999_smstriggeredsend_object.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/33000_33999_smstriggeredsend_object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d77e82a83a9f15ccaec504de8eed178313b3d5f612d0f51c226a1383cfb029f
products:
  - Marketing Cloud Engagement
---
# 33000-33999 SMSTriggeredSend Object

**note:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.



| Error | Type                                | Message                                                                    | Resolution                                                                                                                                                                                             |
| ----- | ----------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 33000 | Client Validation Error             | You must include a SMS Triggered Send Definition                           | Include a SMS triggered send definition in your API call.                                                                                                                                              |
| 33001 | Client Validation Error             | You must include a valid SMS Triggered Send Definition                     | Check to make sure the SMS triggered send definition you wish to use exists.                                                                                                                           |
| 33002 | Client Validation Error             | You must include a customer key on the SMS Triggered Send Definition       | Include a valid customer key in the SMS triggered send definition.                                                                                                                                     |
| 33003 | Client Validation Error             | SMSTrigSend_Client Error_Message Missing                                   | Enter a valid message for the send.                                                                                                                                                                    |
| 33004 | Client Validation Error             | The message is too long.                                                   | Shorten message to accepted SMS standards.                                                                                                                                                             |
| 33005 | Client Validation Error             | Invalid characters in message                                              | Remove invalid characters in message.                                                                                                                                                                  |
| 33006 | Client Validation Error             | From address '{0}' Not Found                                               | <ul><li>If the From Address used belongs to you, contact Global Supportfor assistance in solving the error.</li><li>If the From Address does not belong to you, choose a valid From Address.</li></ul> |
| 33100 | Client Validation Single Send Error | Single sends must include a subscriber                                     | Add a valid subscriber to the send.                                                                                                                                                                    |
| 33101 | Client Validation Single Send Error | This subscriber does not currently exist, you must include a mobile number | Include a valid mobile number in your send.                                                                                                                                                            |
| 33102 | Client Validation Single Send Error | Mobile number does not comply with NANPA                                   | Resolve any error with the phone numbers associated with the send.                                                                                                                                     |
| 33300 | Subscriber Opt Out Error            | This subscriber has opted out of receiving messages                        | Remove the subscriber from the send.                                                                                                                                                                   |
| 33301 | Subscriber Opt Out Error            | This subscriber has globally opted out of receiving messages               | Remove the subscriber from the send.                                                                                                                                                                   |
| 33302 | Subscriber Opt Out Error            | SMSTrigSend_Subscriber_InvalidBlackoutTime                                 |                                                                                                                                                                                                        |
| 33303 | Subscriber Opt Out Error            | SMSTrigSend_Subscriber_InvalidBlackoutTimeZone                             |                                                                                                                                                                                                        |
| 33500 | Critical Error                      | Unknown SMS Triggered Send Type                                            | Correct the configuration of the SMS triggered send definition                                                                                                                                         |
| 33501 | Critical Error                      | Critical Error contact your support representative                         | Contact Global Support- the error has been logged.                                                                                                                                                     |
| 33502 | Critical Error                      | Critical Error unable to send message                                      | Contact Global Support- the error has been logged.                                                                                                                                                     |
| 33503 | Critical Error                      | Critical Error contact your support representative                         | The application can’t create the send job. Contact Global Support- the error has been logged.                                                                                                          |
| 33504 | Critical Error                      | Critical Error contact your support representative                         | The application can’t create a new subscriber. Contact Global Support- the error has been logged.                                                                                                      |
