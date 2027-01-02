---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0670e4645099b3e17dbe239bcda66dd273e46339b5e0132f0ce62167323164a8
title: Message Engagement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-messageengagementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-messageengagementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a86090ed5baa39f60a0857695a54e369624d4b0330028acee9f711e34adfaa72
products:
  - Data 360
---
# Message Engagement DMO

Short Message Service (SMS) messages are text messages sent to mobile phones over telephone networks.

## Object Properties

**Object API Name:** `ssot__MessageEngagement__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PersonalizationContentId** has a FOREIGNKEY relationship with the [Personalization Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationlogdmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **AccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Email DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointemaildmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point App DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointappdmo-dmo.md) `Id` field.
- **EngagementPublicationId** has a FOREIGNKEY relationship with the [Email Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailpublicationdmo-dmo.md) `Id` field.
- **EngagementChannelTypeId** has a FOREIGNKEY relationship with the [Engagement Channel Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneltypedmo-dmo.md) `Id` field.
- **EngagementAssetId** has a FOREIGNKEY relationship with the [SMS Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-smstemplatedmo-dmo.md) `Id` field.
- **EngagementAssetId** has a FOREIGNKEY relationship with the [Email Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailtemplatedmo-dmo.md) `Id` field.
- **EngagementAssetId** has a FOREIGNKEY relationship with the [Device Application Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-deviceapplicationtemplatedmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Social DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointsocialdmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **SalesOrderId** has a FOREIGNKEY relationship with the [Sales Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderdmo-dmo.md) `Id` field.
- **MarketSegmentId** has a FOREIGNKEY relationship with the [Market Segment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketsegmentdmo-dmo.md) `Id` field.
- **MarketJourneyActivityId** has a FOREIGNKEY relationship with the [Market Journey Activity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketjourneyactivitydmo-dmo.md) `Id` field.
- **LeadlId** has a FOREIGNKEY relationship with the [Lead DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **EngagementPublicationId** has a FOREIGNKEY relationship with the [SMS Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-smspublicationdmo-dmo.md) `Id` field.
- **FlowElementRunId** has a FOREIGNKEY relationship with the [Flow Element Run DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-flowelementrundmo-dmo.md) `Id` field.
- **BulkMessageId** has a FOREIGNKEY relationship with the [Bulk Message DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-bulkmessagedmo-dmo.md) `Id` field.
- **EngagementChannelId** has a FOREIGNKEY relationship with the [Engagement Channel DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneldmo-dmo.md) `Id` field.
- **AiAgentSessionId** has a FOREIGNKEY relationship with the [AI Agent Session DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentsessiondmo-dmo.md) `Id` field.
- **CommunicationSubscriptionId** has a FOREIGNKEY relationship with the [Communication Subscription DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-communicationsubscriptiondmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointdmo-dmo.md) `Id` field.
- **ConversationId** has a FOREIGNKEY relationship with the [Conversation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-conversationdmo-dmo.md) `Id` field.
- **DeviceLocaleId** has a FOREIGNKEY relationship with the [Locale DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-localedmo-dmo.md) `Id` field.


## Fields

- [AccountContactId](#accountcontactid)
- [ActionCadenceStepId](#actioncadencestepid)
- [AiAgentSessionId](#aiagentsessionid)
- [AuditLogText](#auditlogtext)
- [BrowserModel](#browsermodel)
- [BrowserName](#browsername)
- [BulkMessageId](#bulkmessageid)
- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommunicationSubscriptionId](#communicationsubscriptionid)
- [ContactPointId](#contactpointid)
- [ContentImpressionRegion](#contentimpressionregion)
- [ConversationId](#conversationid)
- [CorrelationId](#correlationid)
- [CountryId](#countryid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DelivererAcceptedDateTime](#delivereraccepteddatetime)
- [DeliveryNetworkOperatorName](#deliverynetworkoperatorname)
- [DeviceCountryId](#devicecountryid)
- [DeviceIPAddress](#deviceipaddress)
- [DeviceLatitude](#devicelatitude)
- [DeviceLocaleId](#devicelocaleid)
- [DeviceLongitude](#devicelongitude)
- [DeviceModelName](#devicemodelname)
- [DevicePostalCode](#devicepostalcode)
- [DeviceType](#devicetype)
- [EngagementActionReasonText](#engagementactionreasontext)
- [EngagementAssetId](#engagementassetid)
- [EngagementChannelActionId](#engagementchannelactionid)
- [EngagementChannelId](#engagementchannelid)
- [EngagementChannelTypeId](#engagementchanneltypeid)
- [EngagementDateTm](#engagementdatetm)
- [EngagementEventDirectionId](#engagementeventdirectionid)
- [EngagementNbr](#engagementnbr)
- [EngagementNotesTxt](#engagementnotestxt)
- [EngagementPublicationId](#engagementpublicationid)
- [EngagementTypeId](#engagementtypeid)
- [EngagementVehicleId](#engagementvehicleid)
- [ErrorMessageText](#errormessagetext)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [FlowElementRunId](#flowelementrunid)
- [FlowQueuedDateTime](#flowqueueddatetime)
- [GeographicRegion](#geographicregion)
- [Id](#id)
- [IndividualId](#individualid)
- [InteractiveContentType](#interactivecontenttype)
- [InternalEngagementActorId](#internalengagementactorid)
- [InternalOrganizationId](#internalorganizationid)
- [InvocableAcceptedDateTime](#invocableaccepteddatetime)
- [IPAddress](#ipaddress)
- [IsBotClick](#isbotclick)
- [IspFirstAttemptDateTime](#ispfirstattemptdatetime)
- [IsTestSend](#istestsend)
- [KeywordText](#keywordtext)
- [KeywordTxt](#keywordtxt)
- [KQ_AccountContactId](#kq_accountcontactid)
- [KQ_AiAgentSessionId](#kq_aiagentsessionid)
- [KQ_BulkMessageId](#kq_bulkmessageid)
- [KQ_CaseId](#kq_caseid)
- [KQ_ContactPointId](#kq_contactpointid)
- [KQ_EngagementAssetId](#kq_engagementassetid)
- [KQ_EngagementChannelId](#kq_engagementchannelid)
- [KQ_EngagementChannelTypeId](#kq_engagementchanneltypeid)
- [KQ_EngagementPublicationId](#kq_engagementpublicationid)
- [KQ_FlowElementRunId](#kq_flowelementrunid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_LeadlId](#kq_leadlid)
- [KQ_MarketJourneyActivityId](#kq_marketjourneyactivityid)
- [KQ_MarketSegmentId](#kq_marketsegmentid)
- [KQ_PersonalizationContentId](#kq_personalizationcontentid)
- [KQ_SalesOrderId](#kq_salesorderid)
- [LastModifiedDate](#lastmodifieddate)
- [LeadlId](#leadlid)
- [LinkName](#linkname)
- [LinkURL](#linkurl)
- [MarketAudienceId](#marketaudienceid)
- [MarketingEmailListId](#marketingemaillistid)
- [MarketJourneyActivityId](#marketjourneyactivityid)
- [MarketSegmentId](#marketsegmentid)
- [MessageAggregationVendorId](#messageaggregationvendorid)
- [MessageAggregationVendorName](#messageaggregationvendorname)
- [MessageAggregationVendorStatus](#messageaggregationvendorstatus)
- [MessageBatchNumber](#messagebatchnumber)
- [MessageDeliveryShortCd](#messagedeliveryshortcd)
- [MessagePartnerName](#messagepartnername)
- [MessagePricingCategory](#messagepricingcategory)
- [MessageProcessingTimeMs](#messageprocessingtimems)
- [MessagePurpose](#messagepurpose)
- [MessageRecipientSendStatus](#messagerecipientsendstatus)
- [MessageSegmentNumber](#messagesegmentnumber)
- [MessageSegmentTotalCount](#messagesegmenttotalcount)
- [MessageText](#messagetext)
- [MessagingErrorCode](#messagingerrorcode)
- [MobileMessageTrackingId](#mobilemessagetrackingid)
- [Name](#name)
- [NotSentReason](#notsentreason)
- [OriginalURL](#originalurl)
- [OSModelName](#osmodelname)
- [OSName](#osname)
- [PersonalizationContentId](#personalizationcontentid)
- [PersonalizationRequestId](#personalizationrequestid)
- [RecipientIPAddress](#recipientipaddress)
- [RecipientMessageId](#recipientmessageid)
- [ReferralClickId](#referralclickid)
- [ReferralSourceId](#referralsourceid)
- [ReferralSourceType](#referralsourcetype)
- [Referrer](#referrer)
- [ReferrerURL](#referrerurl)
- [ResolvedURL](#resolvedurl)
- [RoutingReasonType](#routingreasontype)
- [SalesOrderId](#salesorderid)
- [SendClassificationId](#sendclassificationid)
- [SenderAccount](#senderaccount)
- [SenderCode](#sendercode)
- [SenderDisplayName](#senderdisplayname)
- [SendInvokedDateTime](#sendinvokeddatetime)
- [SendTimeAttributes](#sendtimeattributes)
- [SendTimeParentSocialId](#sendtimeparentsocialid)
- [SendTimePhoneNumber](#sendtimephonenumber)
- [SendTimeSocialId](#sendtimesocialid)
- [SendTimeUsername](#sendtimeusername)
- [SentDateTm](#sentdatetm)
- [SessionId](#sessionid)
- [ShoppingCartId](#shoppingcartid)
- [SMSCommunicationClass](#smscommunicationclass)
- [SMSSendMethodType](#smssendmethodtype)
- [SMSStandardStatus](#smsstandardstatus)
- [SMSTrackingId](#smstrackingid)
- [SubscriptionOptInDateTime](#subscriptionoptindatetime)
- [SubscriptionOptInStatus](#subscriptionoptinstatus)
- [SubscriptionOptOutDateTime](#subscriptionoptoutdatetime)
- [SubscriptionOptOutStatus](#subscriptionoptoutstatus)
- [TargetEngagementActorId](#targetengagementactorid)
- [TaskId](#taskid)
- [UnsubscribeReasonText](#unsubscribereasontext)
- [UnsubscribeSourceName](#unsubscribesourcename)
- [UserAgentText](#useragenttext)
- [WebCookieId](#webcookieid)
- [WorkflowId](#workflowid)

### AccountContactId

- **Field API Name:** `ssot__AccountContactId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ActionCadenceStepId

- **Field API Name:** `ssot__ActionCadenceStepId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AiAgentSessionId

- **Field API Name:** `AiAgentSessionId__c`
- **Data Type:** TEXT
- **Description:** The identifier of the AiAgent session that is initiated or is associated with this message engagement.

### AuditLogText

- **Field API Name:** `ssot__AuditLogText__c`
- **Data Type:** TEXT
- **Description:** A JSON payload that stores info about the operation, used as an audit trail for legal purposes.

### BrowserModel

- **Field API Name:** `ssot__BrowserModel__c`
- **Data Type:** TEXT
- **Description:** Model or version of the browser used during the engagement.

### BrowserName

- **Field API Name:** `ssot__BrowserName__c`
- **Data Type:** TEXT
- **Description:** Name of the browser used during the engagement.

### BulkMessageId

- **Field API Name:** `ssot__BulkMessageId__c`
- **Data Type:** TEXT
- **Description:** A process that sends SMS or OTT messages to a set of recipients.

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Case record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommunicationSubscriptionId

- **Field API Name:** `ssot__CommunicationSubscriptionId__c`
- **Data Type:** TEXT
- **Description:** Represents a customer's subscription preferences for a specific communication.

### ContactPointId

- **Field API Name:** `ssot__ContactPointId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ContentImpressionRegion

- **Field API Name:** `ContentImpressionRegion__c`
- **Data Type:** TEXT
- **Description:** Name of the impression region associated with the engagement. Emitted by the ContentImpressionRegion Handlebars helper at content authoring time and attached to each click event. Free-form string set by the content author.

### ConversationId

- **Field API Name:** `ssot__ConversationId__c`
- **Data Type:** TEXT
- **Description:** Bi-directional communication that involves two or more participants, which may have been initiated by the organization or the user.

### CorrelationId

- **Field API Name:** `ssot__CorrelationId__c`
- **Data Type:** TEXT
- **Description:** Multiple Message Engagements can be related to common Message or Conversation.

### CountryId

- **Field API Name:** `ssot__CountryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DelivererAcceptedDateTime

- **Field API Name:** `DelivererAcceptedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp (T3) when the Unified Messaging Service (UMS) accepted the message for delivery.

### DeliveryNetworkOperatorName

- **Field API Name:** `ssot__DeliveryNetworkOperatorName__c`
- **Data Type:** TEXT
- **Description:** Name of a company that delivers SMS messages to end users, interfacing with the Aggregation Vendor.

### DeviceCountryId

- **Field API Name:** `ssot__DeviceCountryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeviceIPAddress

- **Field API Name:** `ssot__DeviceIPAddress__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the device ipaddress.

### DeviceLatitude

- **Field API Name:** `ssot__DeviceLatitude__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the device latitude. Do not include currency symbols or commas.

### DeviceLocaleId

- **Field API Name:** `ssot__DeviceLocaleId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeviceLongitude

- **Field API Name:** `ssot__DeviceLongitude__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the device longitude. Do not include currency symbols or commas.

### DeviceModelName

- **Field API Name:** `ssot__DeviceModelName__c`
- **Data Type:** TEXT
- **Description:** Model name of the device used during the engagement.

### DevicePostalCode

- **Field API Name:** `ssot__DevicePostalCode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the device postal code.

### DeviceType

- **Field API Name:** `ssot__DeviceType__c`
- **Data Type:** TEXT
- **Description:** Type of device used during the engagement, such as mobile, tablet, or desktop.

### EngagementActionReasonText

- **Field API Name:** `ssot__EngagementActionReasonText__c`
- **Data Type:** TEXT
- **Description:** Text describing the reason for the engagement action taken.

### EngagementAssetId

- **Field API Name:** `ssot__EngagementAssetId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementChannelActionId

- **Field API Name:** `ssot__EngagementChannelActionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementChannelId

- **Field API Name:** `ssot__EngagementChannelId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementChannelTypeId

- **Field API Name:** `ssot__EngagementChannelTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementDateTm

- **Field API Name:** `ssot__EngagementDateTm__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the engagement date tm.

### EngagementEventDirectionId

- **Field API Name:** `ssot__EngagementEventDirectionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementNbr

- **Field API Name:** `ssot__EngagementNbr__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the engagement nbr.

### EngagementNotesTxt

- **Field API Name:** `ssot__EngagementNotesTxt__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the engagement notes txt.

### EngagementPublicationId

- **Field API Name:** `ssot__EngagementPublicationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementTypeId

- **Field API Name:** `ssot__EngagementTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementVehicleId

- **Field API Name:** `ssot__EngagementVehicleId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ErrorMessageText

- **Field API Name:** `ssot__ErrorMessageText__c`
- **Data Type:** TEXT
- **Description:** An error message displayed to a Message recipient.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FlowElementRunId

- **Field API Name:** `ssot__FlowElementRunId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FlowQueuedDateTime

- **Field API Name:** `FlowQueuedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp (T1) when the message was queued in the Flow engine for processing.

### GeographicRegion

- **Field API Name:** `ssot__GeographicRegion__c`
- **Data Type:** TEXT
- **Description:** Geographic region associated with the record or engagement.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this MessageEngagement record. Maximum size is 36 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InteractiveContentType

- **Field API Name:** `ssot__InteractiveContentType__c`
- **Data Type:** TEXT
- **Description:** For interactive WhatsApp messages stores the interactive MO type. Examples: quick reply, URL, copy code.

### InternalEngagementActorId

- **Field API Name:** `ssot__InternalEngagementActorId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InvocableAcceptedDateTime

- **Field API Name:** `InvocableAcceptedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp (T0) when the invocable action accepted the inbound send request. It's captured by the Invocable Action API and included in the MPT event.

### IPAddress

- **Field API Name:** `ssot__IPAddress__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the ipaddress.

### IsBotClick

- **Field API Name:** `IsBotClick__c`
- **Data Type:** BOOLEAN
- **Description:** Identifies whether the click originated from a bot or a human.

### IspFirstAttemptDateTime

- **Field API Name:** `IspFirstAttemptDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp (T4) of the first MTA/aggregator send attempt, sourced from the UMS EMAIL-DELIVERY-REPORT exhaust event. It represents the terminal point of the E360 processing pipeline.

### IsTestSend

- **Field API Name:** `ssot__IsTestSend__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is test send.

### KeywordText

- **Field API Name:** `ssot__KeywordText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the keyword text.

### KeywordTxt

- **Field API Name:** `ssot__KeywordTxt__c`
- **Data Type:** TEXT
- **Description:** deprecated version of this attribute. Please use KeywordText instead.

### KQ_AccountContactId

- **Field API Name:** `KQ_AccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountContactId

### KQ_AiAgentSessionId

- **Field API Name:** `KQ_AiAgentSessionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AiAgentSessionId

### KQ_BulkMessageId

- **Field API Name:** `KQ_BulkMessageId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BulkMessageId

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_ContactPointId

- **Field API Name:** `KQ_ContactPointId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactPointId

### KQ_EngagementAssetId

- **Field API Name:** `KQ_EngagementAssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementAssetId

### KQ_EngagementChannelId

- **Field API Name:** `KQ_EngagementChannelId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementChannelId

### KQ_EngagementChannelTypeId

- **Field API Name:** `KQ_EngagementChannelTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementChannelTypeId

### KQ_EngagementPublicationId

- **Field API Name:** `KQ_EngagementPublicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementPublicationId

### KQ_FlowElementRunId

- **Field API Name:** `KQ_FlowElementRunId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FlowElementRunId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_LeadlId

- **Field API Name:** `KQ_LeadlId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LeadlId

### KQ_MarketJourneyActivityId

- **Field API Name:** `KQ_MarketJourneyActivityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MarketJourneyActivityId

### KQ_MarketSegmentId

- **Field API Name:** `KQ_MarketSegmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MarketSegmentId

### KQ_PersonalizationContentId

- **Field API Name:** `KQ_PersonalizationContentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PersonalizationContentId

### KQ_SalesOrderId

- **Field API Name:** `KQ_SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LeadlId

- **Field API Name:** `ssot__LeadlId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LinkName

- **Field API Name:** `ssot__LinkName__c`
- **Data Type:** TEXT
- **Description:** Name or label of the link associated with the engagement.

### LinkURL

- **Field API Name:** `ssot__LinkURL__c`
- **Data Type:** TEXT
- **Description:** This is the link that was actually sent in a message to a recipient.  It is often shortened and is often a Salesforce URL that, when clicked, allows us to track and record that activity before redirecting the customer to the Resolved URL.

### MarketAudienceId

- **Field API Name:** `ssot__MarketAudienceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MarketingEmailListId

- **Field API Name:** `ssot__MarketingEmailListId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MarketJourneyActivityId

- **Field API Name:** `ssot__MarketJourneyActivityId__c`
- **Data Type:** TEXT
- **Description:** A step or activity that a customer configures in the Salesforce Journey Builder tool.

### MarketSegmentId

- **Field API Name:** `ssot__MarketSegmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MessageAggregationVendorId

- **Field API Name:** `ssot__MessageAggregationVendorId__c`
- **Data Type:** TEXT
- **Description:** Identifier for a company that enables delivery of SMS messages at scale.

### MessageAggregationVendorName

- **Field API Name:** `ssot__MessageAggregationVendorName__c`
- **Data Type:** TEXT
- **Description:** Name a company that enables delivery of SMS messages at scale.

### MessageAggregationVendorStatus

- **Field API Name:** `ssot__MessageAggregationVendorStatus__c`
- **Data Type:** TEXT
- **Description:** The state of the message send process as reported by the message aggregator ( Twilio). Values are specific to each aggregation vendor and are mapped to SMS Standard Status.

### MessageBatchNumber

- **Field API Name:** `ssot__MessageBatchNumber__c`
- **Data Type:** TEXT
- **Description:** Messages sent via BulkMessage may exist within groups known as.

### MessageDeliveryShortCd

- **Field API Name:** `ssot__MessageDeliveryShortCd__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the message delivery short cd.

### MessagePartnerName

- **Field API Name:** `MessagePartnerName__c`
- **Data Type:** TEXT
- **Description:** Name of the messaging partner/provider that is responsible for billing the messages.

### MessagePricingCategory

- **Field API Name:** `MessagePricingCategory__c`
- **Data Type:** TEXT
- **Description:** Category of message for billing purposes

### MessageProcessingTimeMs

- **Field API Name:** `MessageProcessingTimeMs__c`
- **Data Type:** DOUBLE
- **Description:** The end-to-end processing time in milliseconds, calculated as T4 (MTA egress) minus T0 (Invocable Action accepted). It's used for P99/P95 SLA measurement.

### MessagePurpose

- **Field API Name:** `MessagePurpose__c`
- **Data Type:** TEXT
- **Description:** The send classification defined at content creation. It's used to enforce queue prioritization and for SLA reporting.

### MessageRecipientSendStatus

- **Field API Name:** `ssot__MessageRecipientSendStatus__c`
- **Data Type:** TEXT
- **Description:** The status of an email send with respect to a particular recipient. Values include Sent, Send Blocked, Send Blocked-Compliance.

### MessageSegmentNumber

- **Field API Name:** `ssot__MessageSegmentNumber__c`
- **Data Type:** TEXT
- **Description:** Large messages may be divided into segments. This field identifies each and allows them to be sequenced.

### MessageSegmentTotalCount

- **Field API Name:** `ssot__MessageSegmentTotalCount__c`
- **Data Type:** DOUBLE
- **Description:** If the text message was split into segments, the total count of these segments.

### MessageText

- **Field API Name:** `ssot__MessageText__c`
- **Data Type:** TEXT
- **Description:** The fully rendered message that was sent. Unique to each recipient.

### MessagingErrorCode

- **Field API Name:** `ssot__MessagingErrorCode__c`
- **Data Type:** TEXT
- **Description:** Stores error codes that are specific to SMS and OTT-type messaging. Examples include Unknown Subscriber and Incompatible Subscriber.

### MobileMessageTrackingId

- **Field API Name:** `ssot__MobileMessageTrackingId__c`
- **Data Type:** TEXT
- **Description:** MobileMessageTrackingId is the primary key in the CSchema._MobileMessageTracking table. Note that this is not an event audit table but an Upsert table.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### NotSentReason

- **Field API Name:** `NotSentReason__c`
- **Data Type:** TEXT
- **Description:** The failure classification for messages with a NOT_SENT terminal status. Null when the message is sent successfully.

### OriginalURL

- **Field API Name:** `ssot__OriginalURL__c`
- **Data Type:** TEXT
- **Description:** A URL that the marketing agent constructs as a template.  It contains script elements which are then substituted with personalization information for a given recipient at the time the link is processed.

### OSModelName

- **Field API Name:** `ssot__OSModelName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the osmodel name.

### OSName

- **Field API Name:** `ssot__OSName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the osname.

### PersonalizationContentId

- **Field API Name:** `ssot__PersonalizationContentId__c`
- **Data Type:** TEXT
- **Description:** Identification token for a unique piece of digital content.

### PersonalizationRequestId

- **Field API Name:** `ssot__PersonalizationRequestId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RecipientIPAddress

- **Field API Name:** `ssot__RecipientIPAddress__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the recipient ipaddress.

### RecipientMessageId

- **Field API Name:** `ssot__RecipientMessageId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ReferralClickId

- **Field API Name:** `ReferralClickId__c`
- **Data Type:** TEXT
- **Description:** Click Id of the referral associated with the message

### ReferralSourceId

- **Field API Name:** `ReferralSourceId__c`
- **Data Type:** TEXT
- **Description:** Id of the referral source associated with the message

### ReferralSourceType

- **Field API Name:** `ReferralSourceType__c`
- **Data Type:** TEXT
- **Description:** Source of the referral associated with the message

### Referrer

- **Field API Name:** `ssot__Referrer__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the referrer.

### ReferrerURL

- **Field API Name:** `ssot__ReferrerURL__c`
- **Data Type:** TEXT
- **Description:** URL of the referrer website.

### ResolvedURL

- **Field API Name:** `ssot__ResolvedURL__c`
- **Data Type:** TEXT
- **Description:** his is the final destination of a link, meaning that it is a personalized URL that directs the recipient to the customers website.

### RoutingReasonType

- **Field API Name:** `RoutingReasonType__c`
- **Data Type:** TEXT
- **Description:** For inbound WhatsApp messages and transfers, stores the reason for the routing decision. Examples: SC_ACTIVE_SESSION, MCE_KEYWORD_MATCH, SC_FALLBACK, etc.

### SalesOrderId

- **Field API Name:** `ssot__SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SendClassificationId

- **Field API Name:** `ssot__SendClassificationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SenderAccount

- **Field API Name:** `SenderAccount__c`
- **Data Type:** TEXT
- **Description:** Account associated with sends

### SenderCode

- **Field API Name:** `ssot__SenderCode__c`
- **Data Type:** TEXT
- **Description:** A network-specific access codes used for sending and receiving messages (both SMS and MMS) between consumers and companies.

### SenderDisplayName

- **Field API Name:** `ssot__SenderDisplayName__c`
- **Data Type:** TEXT
- **Description:** Used in together with Sender Code, this contains the name of sender, as seen by the message recipient.

### SendInvokedDateTime

- **Field API Name:** `SendInvokedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp (T2) when the E360 Worker was invoked to process the message send.

### SendTimeAttributes

- **Field API Name:** `SendTimeAttributes__c`
- **Data Type:** TEXT
- **Description:** JSON blob containing the resolved key-value pairs of customer-defined attributes captured at message send time. These attributes represent the actual personalized data values (e.g., coupon codes, booking IDs, loyalty points) that were resolved for each recipient when the message was sent, enabling downstream analytics and reporting on what content was delivered.

### SendTimeParentSocialId

- **Field API Name:** `SendTimeParentSocialId__c`
- **Data Type:** TEXT
- **Description:** The Parent Social ID is an optional identifier used to uniquely resolve a recipient when a social platform assigns multiple IDs to a single user. In case of whatsApp, parent BSUIDs is used and can be used in place of regular BSUIDS to message users. Functionally, parent BSUIDs have the same properties as regular BSUIDs, but can be used by any business phone number within the set of linked portfolios.

### SendTimePhoneNumber

- **Field API Name:** `ssot__SendTimePhoneNumber__c`
- **Data Type:** TEXT
- **Description:** The recipient's phone number at the time the message was sent. Because the ContactPointPhone related to the message is managed by identity resolution, it could change. This field preserves the original email address.

### SendTimeSocialId

- **Field API Name:** `SendTimeSocialId__c`
- **Data Type:** TEXT
- **Description:** Social Id of the recipient. BSUID in case of WhatsApp.

### SendTimeUsername

- **Field API Name:** `SendTimeUsername__c`
- **Data Type:** TEXT
- **Description:** Social media user name of the recipient.

### SentDateTm

- **Field API Name:** `ssot__SentDateTm__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the sent date tm.

### SessionId

- **Field API Name:** `ssot__SessionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ShoppingCartId

- **Field API Name:** `ssot__ShoppingCartId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SMSCommunicationClass

- **Field API Name:** `ssot__SMSCommunicationClass__c`
- **Data Type:** TEXT
- **Description:** Types of SMS Messaging: Other, SMS, SMS Text, and SMS with Media.

### SMSSendMethodType

- **Field API Name:** `ssot__SMSSendMethodType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the smssend method type.

### SMSStandardStatus

- **Field API Name:** `ssot__SMSStandardStatus__c`
- **Data Type:** TEXT
- **Description:** Types of SMS Standard Status: 000 (QueuedToSfmcSendService), 1500 (QueueFailureToSfmcSendService), 2600 (ThrottledToAggregator) Internal Description.

### SMSTrackingId

- **Field API Name:** `ssot__SMSTrackingId__c`
- **Data Type:** TEXT
- **Description:** The identifier for a record in the SMS Tracking object. Each row is an event such as  'Enroute to Carrier' (or) 'Delivered to Handset'.The refrenced record is an intermediate state of the message, whereas MobileMessageTrackingId is the latest.

### SubscriptionOptInDateTime

- **Field API Name:** `ssot__SubscriptionOptInDateTime__c`
- **Data Type:** DATETIME
- **Description:** When the user opted in to the subscription.

### SubscriptionOptInStatus

- **Field API Name:** `ssot__SubscriptionOptInStatus__c`
- **Data Type:** TEXT
- **Description:** The state of a user's opt-in status. Values may include Unknown, Opt-in and Opt-out.

### SubscriptionOptOutDateTime

- **Field API Name:** `ssot__SubscriptionOptOutDateTime__c`
- **Data Type:** DATETIME
- **Description:** When the user opted out of the subscription.

### SubscriptionOptOutStatus

- **Field API Name:** `ssot__SubscriptionOptOutStatus__c`
- **Data Type:** TEXT
- **Description:** The state of a user's opt-in status. Values may include Unknown, Opt-in and Opt-out.

### TargetEngagementActorId

- **Field API Name:** `ssot__TargetEngagementActorId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TaskId

- **Field API Name:** `ssot__TaskId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### UnsubscribeReasonText

- **Field API Name:** `ssot__UnsubscribeReasonText__c`
- **Data Type:** TEXT
- **Description:** Why the recipient chose to unsubscribe.

### UnsubscribeSourceName

- **Field API Name:** `ssot__UnsubscribeSourceName__c`
- **Data Type:** TEXT
- **Description:** The mechanism used to initiate the unsubscribe event.

### UserAgentText

- **Field API Name:** `ssot__UserAgentText__c`
- **Data Type:** TEXT
- **Description:** Full user agent string identifying the browser, operating system, and device used during the engagement.

### WebCookieId

- **Field API Name:** `ssot__WebCookieId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### WorkflowId

- **Field API Name:** `ssot__WorkflowId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
