---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2ef266eae37e915be5203244b73839710dbebbff586e9ba6f87a1ae0fc1235e
title: Supported Operations for Objects and Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/supported_operations_for_objects_and_methods.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97e61b0370ab40b53ada9f33624352b6e899ecf50701f0844619056b2dc14206
products:
  - Marketing Cloud Engagement
---
# Supported Operations for Objects and Methods

This chart lists the supported operations for objects and methods within the SOAP API.

| APIObject                              | Create | Retrieve | Update | Delete | Perform | Schedule | Configure |
| -------------------------------------- | ------ | -------- | ------ | ------ | ------- | -------- | --------- |
| Account                                | X      |          | X      | X      |         |          |           |
| AccountPrivateLabel                    |        | X        |        |        |         |          |           |
| AccountUser                            | X      | X        | X      |        |         |          |           |
| Asset                                  | X      | X        | X      | X      |         |          |           |
| Automation                             | X      | X        | X      | X      | X       | X        |           |
| AutomationInstance                     | X      | X        | X      |        | X       | X        |           |
| BounceEvent                            |        | X        |        |        |         |          |           |
| BusinessRule                           |        | X        | X      |        |         |          |           |
| BusinessUnit                           | X      | X        | X      | X      |         |          |           |
| Campaign                               |        |          |        |        | X       | X        |           |
| Category                               | X      | X        | X      | X      |         |          |           |
| ClickEvent                             |        | X        |        |        |         |          |           |
| ContactEvent                           | X      |          | X      | X      |         |          |           |
| ContentArea                            | X      | X        | X      | X      |         |          |           |
| ContentValidation                      |        |          |        |        | X       |          |           |
| DataExtension                          | X      |          | X      | X      | X       |          |           |
| DataExtensionField                     |        | X        |        |        |         |          |           |
| DataExtensionObject                    | X      | X        | X      | X      |         |          |           |
| DataExtensionTemplate                  |        | X        |        |        |         |          |           |
| DataExtractActivity                    |        |          | X      |        | X       |          |           |
| DataFolder                             | X      | X        | X      | X      |         |          |           |
| DeliveryProfile                        | X      |          | X      | X      |         |          |           |
| Email                                  | X      | X        | X      | X      |         |          |           |
| EmailSendDefinition                    | X      |          | X      | X      | X       | X        |           |
| ExtractDefinition                      |        | X        |        |        | X       |          |           |
| ExtractDescription                     |        | X        |        |        |         |          |           |
| FileTransferActivity                   | X      |          |        |        | X       |          |           |
| FileTrigger                            | X      | X        | X      | X      | X       |          |           |
| FileTriggerTypeLastPull                |        | X        |        |        |         |          |           |
| FilterActivity                         | X      | X        | X      | X      | X       |          |           |
| FilterDefinition                       | X      |          | X      | X      |         |          |           |
| GlobalUnsubscribeCategory              | X      | X        | X      |        |         |          |           |
| Group                                  |        | X        | X      | X      |         |          |           |
| GroupDefinition                        |        |          |        |        | X       |          |           |
| HelpMOKeyword                          |        | X        |        |        |         |          |           |
| HiveQueryDefinition                    | X      | X        | X      | X      | X       |          |           |
| ImportDefinition                       | X      | X        | X      | X      | X       |          |           |
| Link                                   |        | X        |        |        |         |          |           |
| LinkSend                               |        | X        |        |        |         |          |           |
| List                                   | X      |          | X      | X      |         |          |           |
| MessageSendActivity                    |        |          |        |        | X       |          |           |
| MessagingVendorKind                    | X      | X        | X      | X      |         |          |           |
| NotSentEvent                           |        | X        |        |        |         |          |           |
| OpenEvent                              |        | X        |        |        |         |          |           |
| PlatformApplication                    | X      | X        | X      |        | X       |          |           |
| PlatformApplicationPackage             |        | X        |        |        |         |          |           |
| Portfolio                              | X      |          | X      | X      |         |          |           |
| PrivateDomain                          |        | X        |        |        |         |          |           |
| PrivateIP                              |        | X        |        |        |         |          |           |
| ProgramManifestTemplate                | X      | X        | X      | X      | X       |          |           |
| PropertyDefinition                     | X      |          | X      | X      |         |          |           |
| Publication                            | X      | X        | X      | X      |         |          |           |
| PublicKeyManagement                    | X      | X        | X      | X      |         |          |           |
| QueryDefinition                        | X      | X        | X      | X      | X       |          |           |
| ReplyMailManagementConfiguration       | X      |          | X      |        |         |          |           |
| ReportActivity                         |        |          |        |        | X       |          |           |
| ResultItem                             |        | X        |        |        |         |          |           |
| Role                                   | X      |          | X      | X      |         |          |           |
| ScheduledConversation                  |        |          |        | X      |         |          |           |
| ScheduledRequest                       |        |          |        | X      |         |          |           |
| Send                                   | X      | X        | X      | X      | X       |          |           |
| SendAdditionalAttribute                |        |          | X      | X      |         |          |           |
| SendClassification                     | X      |          | X      | X      |         |          |           |
| SendEmailMOKeyword                     |        | X        |        |        |         |          |           |
| SenderProfile                          | X      | X        | X      | X      |         |          |           |
| SendEmailMOKeyword                     |        | X        |        |        |         |          |           |
| SendSMSMOKeyword                       |        | X        |        |        |         |          |           |
| SendSummary                            |        | X        |        |        |         |          |           |
| SentEvent                              |        | X        |        |        |         |          |           |
| SMSMOEvent                             |        | X        |        |        |         |          |           |
| SMSSharedKeyword                       |        | X        |        |        |         |          |           |
| SMSTriggeredSend                       |        | X        |        |        |         |          |           |
| SMSTiggeredSendDefinition              |        | X        |        |        |         |          |           |
| Subscriber                             | X      | X        | X      | X      |         |          |           |
| SubscriberList                         | X      |          | X      | X      |         |          |           |
| SubscriberSendResult                   |        | X        |        |        |         |          |           |
| SuppressionListContext                 |        | X        |        |        |         |          |           |
| SuppressionListData                    | X      |          | X      | X      |         |          |           |
| SuppressionListDefinition              | X      | X        | X      | X      |         |          |           |
| Template                               | X      | X        | X      | X      |         |          |           |
| TimeZone                               |        | X        |        |        |         |          |           |
| TrackingEvent                          |        | X        |        |        |         |          |           |
| TriggeredSend                          | X      |          | X      | X      |         |          |           |
| TriggeredSendDefinition                | X      |          | X      | X      |         |          |           |
| UnsubEvent                             |        | X        |        |        |         |          |           |
| UnsubscribeFromSMSPublicationMOKeyword |        | X        |        |        |         |          |           |
| UserAccess                             |        | X        |        |        |         |          |           |
| VoiceTriggeredSend                     | X      |          |        |        |         |          |           |
