---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80ef1449acef9362e4d73534f56b316e7863ef69b6e0002c19183222f4b642f8
title: Scopes by Object Type in SOAP API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/soap-api-scopes-object-type.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap-api-scopes-object-type.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8aece4fb1382703feb33db0e603ef2f7cc61c0156fda9e879d6be8b9b4a83c5
products:
  - Marketing Cloud Engagement
---
# Scopes by Object Type in SOAP API

Find an object type to see the scopes that your installed package must include to create, update, delete, or retrieve that object with SOAP API.

Some calls need extra scopes based on the action or the request properties. For the DataFolder object, see [Scopes for DataFolder Objects](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap-api-scopes-datafolder.md). For Perform actions, see [Scopes for Perform Actions](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap-api-scopes-perform.md). If specific request properties require extra scopes, the entry for the object type lists them.

## Account

The Create, Update, and Delete methods require the `accounts_write` scope.

The Retrieve method requires the `accounts_read` scope.

## AccountPrivateLabel

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method doesn't require any scopes for this object type.

## AccountUser

The Create and Update methods require the `users_write` scope.

No scope grants permission for the Create and Update methods in these cases:

- If role-based access control isn't enabled for the account
- If the request includes roles with at least one system-defined role

The Delete method requires the `users_write` scope.

The Retrieve method requires the `users_read` scope.

## Asset

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## AttributeSet

The Create, Update, and Delete methods don't require any scopes for this object type.

SOAP API doesn't support the Retrieve method for this object type.

## Authentication

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

No scope grants permission for the Retrieve method.

## Automation

The Create, Update, and Delete methods require the `automations_write` scope.

The Retrieve method requires the `automations_read` scope.

## AutomationInstance

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method doesn't require any scopes for this object type.

## BounceEvent

The Create, Update, and Delete methods don't require any scopes for this object type.

The Retrieve method requires both the `email_read` and the `tracking_events_read` scopes.

## Brand

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## BrandTag

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## BusinessRule

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## BusinessUnit

The Create, Update, and Delete methods require the `accounts_write` scope.

The Retrieve method requires the `accounts_read` scope.

## Campaign

The Create, Update, and Delete methods require the `automations_write` scope.

SOAP API doesn't support the Retrieve method for this object type.

## Category

The Create and Delete methods require at least one of these scopes:

- `documents_and_images_write`
- `saved_content_write`

The Update method requires the `documents_and_images_write` scope.

The Retrieve method requires at least one of these scopes:

- `accounts_read`
- `approvals_read`
- `audiences_read`
- `automations_read`
- `calendar_read`
- `campaign_read`
- `data_extensions_read`
- `data_extensions_write`
- `documents_and_images_read`
- `email_read`
- `file_locations_read`
- `journeys_read`
- `list_and_subscribers_read`
- `ott_chat_messaging_read`
- `push_read`
- `saved_content_read`
- `sms_read`
- `social_read`
- `tags_read`
- `tracking_events_read`
- `users_read`
- `web_read`
- `workflows_read`

## ClickEvent

The Create, Update, and Delete methods don't require any scopes for this object type.

The Retrieve method requires both the `email_read` and the `tracking_events_read` scopes.

## ContactEvent

The Create, Update, and Delete methods don't require any scopes for this object type.

SOAP API doesn't support the Retrieve method for this object type.

## ContentArea

The Create, Update, and Delete methods require the `saved_content_write` scope.

The Retrieve method requires the `saved_content_read` scope.

## ContentValidation

The Create, Update, and Delete methods don't require any scopes for this object type.

SOAP API doesn't support the Retrieve method for this object type.

## DataExtension

The Create, Update, and Delete methods require the `data_extensions_write` scope.

The Retrieve method requires the `data_extensions_read` scope.

## DataExtensionField

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method doesn't require any scopes for this object type.

## DataExtensionObject

The Create, Update, Delete, and Retrieve methods require the `data_extensions_write` scope.

## DataExtensionTemplate

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method doesn't require any scopes for this object type.

## DataExtractActivity

The Create, Update, and Delete methods require the `automations_write` scope.

SOAP API doesn't support the Retrieve method for this object type.

## DataFolder

The scopes for the Create, Update, and Delete methods depend on the content type of the folder. See [Scopes for DataFolder Objects](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap-api-scopes-datafolder.md).

The Retrieve method requires at least one of these scopes:

- `accounts_read`
- `approvals_read`
- `audiences_read`
- `automations_read`
- `calendar_read`
- `campaign_read`
- `data_extensions_read`
- `data_extensions_write`
- `documents_and_images_read`
- `email_read`
- `file_locations_read`
- `journeys_read`
- `list_and_subscribers_read`
- `ott_chat_messaging_read`
- `push_read`
- `saved_content_read`
- `sms_read`
- `social_read`
- `tags_read`
- `tracking_events_read`
- `users_read`
- `web_read`
- `workflows_read`

## DeliveredEvent

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method doesn't require any scopes for this object type.

## DeliveryProfile

The Create, Update, and Delete methods require the `email_write` scope.

SOAP API doesn't support the Retrieve method for this object type.

## DoubleOptInMOKeyword

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## Email

The Create, Update, and Delete methods require the `email_write` scope.

The Retrieve method requires the `email_read` scope.

## EmailSendDefinition

The Create, Update, and Delete methods require the `email_write` scope.

The Create and Update methods sometimes require extra scopes.

- If a `SendDefinitionList` entry has a `List.ID` equal to the All Subscribers list ID and a `DataSourceTypeID` other than `CustomObject`, the call also requires either the `email_send` or the `list_and_subscribers_write` scope.
- If a `SendDefinitionList` entry has `DataSourceTypeID` equal to `List` and `SendDefinitionListType` equal to `SourceList`, the call also requires the `email_send` scope.

The Retrieve method requires the `email_read` scope.

## ExtractDefinition

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## ExtractDescription

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method doesn't require any scopes for this object type.

## FileTransferActivity

The Create, Update, and Delete methods require the `automations_write` scope.

SOAP API doesn't support the Retrieve method for this object type.

## FileTrigger

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## FileTriggerTypeLastPull

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method doesn't require any scopes for this object type.

## FilterActivity

The Create, Update, and Delete methods require the `automations_write` scope.

For the Create method, if `SourceTypeID` is `SubscriberList` and `SourceObjectID` equals the object ID of the All Subscribers list, the call also requires the `list_and_subscribers_write` scope.

The Retrieve method requires the `automations_read` scope.

## FilterDefinition

The Create, Update, and Delete methods require either the `data_extensions_write` or the `list_and_subscribers_write` scope.

The Retrieve method requires both the `data_extensions_read` and the `list_and_subscribers_read` scopes.

## ForwardedEmailEvent

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method requires the `email_read` scope.

## ForwardedEmailOptInEvent

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method requires the `email_read` scope.

## GlobalUnsubscribeCategory

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## Group

The Create, Update, and Delete methods require the `list_and_subscribers_write` scope.

The Retrieve method requires the `list_and_subscribers_read` scope.

## GroupDefinition

The Create, Update, and Delete methods don't require any scopes for this object type.

SOAP API doesn't support the Retrieve method for this object type.

## HelpMOKeyword

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## ImportDefinition

The Create, Update, and Delete methods require the `automations_write` scope.

For the Create method, the call requires extra scopes in these cases.

- If the `DestinationObject` is a List, the call also requires the `data_extensions_write` scope.
- If the request uses `List/ImportSubscribers` and the `DestinationObject` is a List, the call also requires the `list_and_subscribers_write` scope.

For the Update method, if the request uses `DataExtension/Import` or `DataExtension/ManageData` and the destination is a `DataExtension` with a non-blank object ID, the call also requires both the `data_extensions_write` and the `list_and_subscribers_write` scopes.

The Retrieve method requires the `automations_read` scope.

## ImportResultsSummary

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method doesn't require any scopes for this object type.

## IntegrationProfileDefinition

The Create, Update, and Delete methods don't require any scopes for this object type.

SOAP API doesn't support the Retrieve method for this object type.

## Link

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

No scope grants permission for the Retrieve method.

## LinkSend

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method doesn't require any scopes for this object type.

## List

The Create, Update, and Delete methods require the `list_and_subscribers_write` scope.

The Retrieve method requires the `list_and_subscribers_read` scope.

## ListAttribute

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## ListSend

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method doesn't require any scopes for this object type.

## ListSubscriber

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method requires the `list_and_subscribers_read` scope.

## MessageSendActivity

The Create, Update, and Delete methods don't require any scopes for this object type.

SOAP API doesn't support the Retrieve method for this object type.

## MessagingVendorKind

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## NotSentEvent

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## OpenEvent

The Create, Update, and Delete methods don't require any scopes for this object type.

The Retrieve method requires the `email_read` scope.

## PlatformApplication

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## PlatformApplicationPackage

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method requires the `installed_packages_administer` scope.

## Portfolio

The Create, Update, and Delete methods require the `documents_and_images_write` scope.

The Retrieve method requires the `documents_and_images_read` scope.

## PrivateDomain

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method doesn't require any scopes for this object type.

## PrivateIP

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method requires the `email_read` scope.

## ProgramManifestTemplate

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## Publication

The Create, Update, and Delete methods require the `list_and_subscribers_write` scope.

The Retrieve method requires the `list_and_subscribers_read` scope.

## PublicationSubscriber

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method doesn't require any scopes for this object type.

## PublicKeyManagement

The Create, Update, and Delete methods require the `file_locations_write` scope.

The Retrieve method requires the `file_locations_read` scope.

## QueryDefinition

The Create, Update, and Delete methods require the `automations_write` scope.

The Retrieve method requires the `automations_read` scope.

## ReplyMailManagementConfiguration

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## ReportActivity

The Create, Update, and Delete methods require the `automations_write` scope.

SOAP API doesn't support the Retrieve method for this object type.

## ResultItem

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method doesn't require any scopes for this object type.

## ResultMessage

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method doesn't require any scopes for this object type.

## Role

The Create, Update, and Delete methods require the `users_write` scope.

The Retrieve method requires the `users_read` scope.

## ScheduledConversation

No scope grants permission for the Create and Update methods.

The Delete method doesn't require any scopes for this object type.

SOAP API doesn't support the Retrieve method for this object type.

## ScheduledRequest

No scope grants permission for the Create and Update methods.

The Delete method doesn't require any scopes for this object type.

SOAP API doesn't support the Retrieve method for this object type.

## Send

The Create, Update, and Delete methods require the `email_write` scope.

For the Create method, the call requires extra scopes in these cases.

- If the value of `Send.List` equals the All Subscribers list ID, the call also requires the `list_and_subscribers_write` scope.
- If the value of `Send.List` isn't empty and none of its list IDs equals the All Subscribers list ID, the call also requires the `email_send` scope.
- If the value of `Send.List` contains the All Subscribers list ID, the call also requires both the `email_send` and `list_and_subscribers_write` scopes.

For the Update method, the call requires extra scopes in these cases.

- If the value of `Send.List` contains the All Subscribers list ID, the call also requires both the `email_send` and `list_and_subscribers_write` scopes.

The Retrieve method requires the `email_read` scope.

## SendAdditionalAttribute

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## SendClassification

The Create, Update, and Delete methods require the `email_write` scope.

The Retrieve method requires the `email_read` scope.

## SendEmailMOKeyword

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## SenderProfile

The Create, Update, and Delete methods require the `email_write` scope.

The Retrieve method requires the `email_read` scope.

## SendSMSMOKeyword

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## SendSummary

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## SentEvent

The Create, Update, and Delete methods don't require any scopes for this object type.

The Retrieve method requires the `email_read` scope.

## SMSMOEvent

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method doesn't require any scopes for this object type.

## SMSMTEvent

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method doesn't require any scopes for this object type.

## SmsSendActivity

The Create, Update, and Delete methods don't require any scopes for this object type.

SOAP API doesn't support the Retrieve method for this object type.

## SMSSharedKeyword

The Create, Update, and Delete methods require the `sms_write` scope.

The Retrieve method requires the `sms_read` scope.

## SMSTriggeredSend

The Create method requires both the `sms_send` and the `sms_write` scopes.

The Update and Delete methods require the `sms_write` scope.

The Retrieve method requires the `sms_read` scope.

## SMSTriggeredSendDefinition

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## Subscriber

The Create, Update, and Delete methods require the `list_and_subscribers_write` scope.

The Retrieve method requires the `list_and_subscribers_read` scope.

## SubscriberList

The Create, Update, and Delete methods don't require any scopes for this object type.

The Retrieve method requires the `list_and_subscribers_read` scope.

## SubscriberSendResult

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## SuppressionListContext

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method doesn't require any scopes for this object type.

## SuppressionListData

The Create, Update, and Delete methods don't require any scopes for this object type.

SOAP API doesn't support the Retrieve method for this object type.

## SuppressionListDefinition

The Create, Update, and Delete methods require the `list_and_subscribers_write` scope.

The Retrieve method requires the `list_and_subscribers_read` scope.

## SurveyEvent

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method doesn't require any scopes for this object type.

## Template

The Create, Update, and Delete methods require the `email_write` scope.

The Retrieve method requires the `email_read` scope.

## TimeZone

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method doesn't require any scopes for this object type.

## TrackingEvent

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method doesn't require any scopes for this object type.

## TriggeredSend

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## TriggeredSendDefinition

The Create, Update, and Delete methods require the `email_write` scope.

For the Create and Update methods, if `List.ID` equals the All Subscribers list ID and `SendSourceDataExtension` doesn't have an object ID or is null, the call also requires either the `email_send` or the `list_and_subscribers_write` scope.

The Retrieve method requires the `email_read` scope.

## TriggeredSendSummary

SOAP API doesn't support the Create, Update, or Delete methods for this object type.

The Retrieve method doesn't require any scopes for this object type.

## UnsubEvent

The Create, Update, and Delete methods don't require any scopes for this object type.

The Retrieve method requires the `email_read` scope.

## UnsubscribeFromSMSPublicationMOKeyword

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## UserAccess

The Create, Update, Delete, and Retrieve methods don't require any scopes for this object type.

## VoiceTriggeredSend

No scope grants permission for the Create, Update, and Delete methods.

SOAP API doesn't support the Retrieve method for this object type.

## See Also

- [Scopes Required for SOAP API Calls](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap-api-scopes.md)
- [Authenticate Your SOAP API Calls](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/authenticate-soap-api.md)
