---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 778eff970226051ac3540d3eb39946174532a52ceb5e31877a4af60a745b8e40
title: Transactional API Response Level Error Codes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/transactional-send-response.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/transactional-send-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c8aad41ca8a8ed4e077300966878dca7c3718863ac930a51a0459a16880dd48
products:
  - Marketing Cloud Engagement
---
# Transactional API Response Level Error Codes

A response level error code occurs when there’s a problem with syntax or other synchronous processing error, such as reusing a duplicate messageKey or malformed email address.

## Response-Level Error Codes

| Error Code | Error Message                                                               | Message-specific or definition (Resource) | Channel          |
| ---------- | --------------------------------------------------------------------------- | ----------------------------------------- | ---------------- |
| 10000      | MCMS_UTM_Validation                                                         | /definitions                              | email, sms, push |
| 10001      | MCMS_UTM_Validation_InvalidDataType                                         | /definitions                              | email, sms, push |
| 10002      | MCMS_UTM_Validation_MissingRequiredField                                    | /definitions                              | email, sms, push |
| 10003      | MCMS_UTM_Validation_IncorrectFormat                                         | /definitions                              | email, sms, push |
| 10005      | MCMS_UTM_Validation_InvalidValue                                            | /definitions                              | email, sms, push |
| 30000      | MCMS_UTM_Runtime                                                            | /definitions                              | email, sms, push |
| 30001      | MCMS_UTM_Runtime_InvalidOperation                                           | /definitions                              | email, sms, push |
| 30003      | MCMS_UTM_Runtime_ObjectNotFound                                             | /definitions                              | email, sms, push |
| 30004      | MCMS_UTM_Runtime_ObjectAlreadyExists                                        | /definitions                              | email, sms, push |
| 40000      | MCMS_UTM_Authentication                                                     | /definitions                              | email, sms, push |
| 40001      | MCMS_UTM_Authentication_NotAuthenticated                                    | /definitions                              | email, sms, push |
| 109001     | MCMS_UTM_ResponsesHasErrors                                                 | /messages                                 | email, sms, push |
| 109101     | MCMS_UTM_Validation_TooManySubscribers                                      | /messages                                 | email, sms, push |
| 109102     | MCMS_UTM_Validation_NoSubscribers                                           | /messages                                 | email, sms, push |
| 109103     | MCMS_UTM_Validation_NoValidSubscribers                                      | /messages                                 | email, sms, push |
| 109104     | MCMS_UTM_Validation_MissingRequiredField_messageKey                         | /messages                                 | email, sms, push |
| 109105     | MCMS_UTM_Validation_MissingRequiredField_subscriberKey                      | /messages                                 | email, sms, push |
| 109106     | MCMS_UTM_Validation_MissingRequiredField_to                                 | /messages                                 | email, sms, push |
| 109107     | MCMS_UTM_Validation_MissingRequiredField_definitionKey                      | /definitions                              | email, sms, push |
| 109108     | MCMS_UTM_Validation_InvalidValue_messageKey                                 | /messages                                 | email, sms, push |
| 109109     | MCMS_UTM_Validation_InvalidValue_subscriberKey                              | /messages                                 | email, sms, push |
| 109110     | MCMS_UTM_Validation_DuplicateMessageKey                                     | /messages                                 | email, sms, push |
| 109111     | MCMS_UTM_Validation_InvalidValue_definitionKey                              | /messages                                 | email, sms, push |
| 109112     | MCMS_UTM_Validation_InvalidValue_options                                    | /definitions                              | email, sms, push |
| 109113     | MCMS_UTM_Validation_InvalidValue_autoAddSubscriber                          | /definitions                              | email, sms       |
| 109114     | MCMS_UTM_Validation_InvalidValue_resubscribe                                | /definitions                              | email, sms       |
| 109115     | MCMS_UTM_Validation_InvalidValue_keyword                                    | /definitions                              | sms              |
| 109116     | MCMS_UTM_Validation_InvalidValue_resubscribe_true_without_keyword_specified | /definitions                              | sms              |
| 109120     | MCMS_UTM_Validation_MissingRequiredField_keyword                            | /definitions                              | sms              |
| 109121     | MCMS_UTM_Validation_InvalidValue_to                                         | /messages                                 | email, sms, push |
| 109122     | MCMS_UTM_Validation_UnknownFieldName                                        | /messages                                 | email, sms, push |
| 109123     | MCMS_UTM_Validation_InvalidValue_classification_IncorrectType               | /definitions                              | email            |
| 109124     | MCMS_UTM_Validation_email_does_not_pass_validation                          | /definitions                              | email            |
| 109125     | MCMS_UTM_Validation_InvalidValue_updateSubscriber                           | /definitions                              | email, sms       |

## See Also

- [Transactional Messaging Email API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_transactional_messaging_email)
- [Transactional Messaging Push API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_transactional_messaging_push)
- [Transactional Messaging OTT API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_transactional_messaging_ott)
- [Transactional Messaging SMS API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_transactional_messaging_sms)
