---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e33f44374ea705c1b235dc110aa0a59d3133e765acc06f2298f3fc1b464bad2
title: Email Engagement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-emailengagementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailengagementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b16c08daa2393a374236e2da3e355814aa99c34c1187dc1e0545848153859bfe
products:
  - Data 360
---
# Email Engagement DMO

Data captured from various data sources about a engagement.

## Object Properties

**Object API Name:** `ssot__EmailEngagement__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **DeviceLocaleId** has a FOREIGNKEY relationship with the [Locale DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-localedmo-dmo.md) `Id` field.
- **AccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **FlowElementRunId** has a FOREIGNKEY relationship with the [Flow Element Run DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-flowelementrundmo-dmo.md) `Id` field.
- **StateProvinceId** has a FOREIGNKEY relationship with the [State Province DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stateprovincedmo-dmo.md) `Id` field.
- **BulkEmailMessageId** has a FOREIGNKEY relationship with the [Bulk Email Message DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-bulkemailmessagedmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointdmo-dmo.md) `Id` field.
- **LeadlId** has a FOREIGNKEY relationship with the [Lead DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.md) `Id` field.
- **EngagementActionId** has a FOREIGNKEY relationship with the [Engagement Action DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementactiondmo-dmo.md) `Id` field.
- **PersonalizationContentId** has a FOREIGNKEY relationship with the [Personalization Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationlogdmo-dmo.md) `Id` field.
- **SalesOrderId** has a FOREIGNKEY relationship with the [Sales Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderdmo-dmo.md) `Id` field.
- **MarketSegmentId** has a FOREIGNKEY relationship with the [Market Segment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketsegmentdmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Email DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointemaildmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point App DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointappdmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **EngagementPublicationId** has a FOREIGNKEY relationship with the [SMS Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-smspublicationdmo-dmo.md) `Id` field.
- **EngagementPublicationId** has a FOREIGNKEY relationship with the [Email Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailpublicationdmo-dmo.md) `Id` field.
- **EngagementChannelTypeId** has a FOREIGNKEY relationship with the [Engagement Channel Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneltypedmo-dmo.md) `Id` field.
- **EngagementAssetId** has a FOREIGNKEY relationship with the [SMS Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-smstemplatedmo-dmo.md) `Id` field.
- **EngagementAssetId** has a FOREIGNKEY relationship with the [Email Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailtemplatedmo-dmo.md) `Id` field.
- **EngagementAssetId** has a FOREIGNKEY relationship with the [Device Application Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-deviceapplicationtemplatedmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Social DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointsocialdmo-dmo.md) `Id` field.
- **MarketJourneyActivityId** has a FOREIGNKEY relationship with the [Market Journey Activity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketjourneyactivitydmo-dmo.md) `Id` field.
- **ConversationId** has a FOREIGNKEY relationship with the [Conversation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-conversationdmo-dmo.md) `Id` field.
- **AiAgentSessionId** has a FOREIGNKEY relationship with the [AI Agent Session DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentsessiondmo-dmo.md) `Id` field.
- **EmailMessageId** has a FOREIGNKEY relationship with the [Email Message DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailmessagedmo-dmo.md) `Id` field.
- **EngagementChannelId** has a FOREIGNKEY relationship with the [Engagement Channel DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneldmo-dmo.md) `Id` field.
- **MarketingEmailListId** has a FOREIGNKEY relationship with the [Marketing Email List DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketingemaillistdmo-dmo.md) `Id` field.


## Fields

- [AccountContactId](#accountcontactid)
- [ActionCadenceStepId](#actioncadencestepid)
- [AiAgentSessionId](#aiagentsessionid)
- [BccAddress](#bccaddress)
- [BounceReasonText](#bouncereasontext)
- [BounceSubCategory](#bouncesubcategory)
- [BrowserModel](#browsermodel)
- [BrowserName](#browsername)
- [BulkEmailMessageBatchNumber](#bulkemailmessagebatchnumber)
- [BulkEmailMessageId](#bulkemailmessageid)
- [CaseId](#caseid)
- [CcAddress](#ccaddress)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CityName](#cityname)
- [ComplaintSourceName](#complaintsourcename)
- [ConsentToken](#consenttoken)
- [ContactPointId](#contactpointid)
- [ContentImpressionRegion](#contentimpressionregion)
- [ConversationId](#conversationid)
- [CountryId](#countryid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DelivererAcceptedDateTime](#delivereraccepteddatetime)
- [DeviceCountryId](#devicecountryid)
- [DeviceIPAddress](#deviceipaddress)
- [DeviceLatitude](#devicelatitude)
- [DeviceLocaleId](#devicelocaleid)
- [DeviceLongitude](#devicelongitude)
- [DeviceModelName](#devicemodelname)
- [DevicePostalCode](#devicepostalcode)
- [DeviceTypeText](#devicetypetext)
- [DigitalContentComponentId](#digitalcontentcomponentid)
- [EmailBounceType](#emailbouncetype)
- [EmailClientModel](#emailclientmodel)
- [EmailClientName](#emailclientname)
- [EmailDomainName](#emaildomainname)
- [EmailFromAddr](#emailfromaddr)
- [EmailFromName](#emailfromname)
- [EmailMessageId](#emailmessageid)
- [EmailName](#emailname)
- [EmailRecipientSendStatus](#emailrecipientsendstatus)
- [EmailSenderIPAddress](#emailsenderipaddress)
- [EngagementActionId](#engagementactionid)
- [EngagementActionReasonText](#engagementactionreasontext)
- [EngagementAssetId](#engagementassetid)
- [EngagementChannelActionId](#engagementchannelactionid)
- [EngagementChannelId](#engagementchannelid)
- [EngagementChannelTypeId](#engagementchanneltypeid)
- [EngagementDateTm](#engagementdatetm)
- [EngagementEventDirectionId](#engagementeventdirectionid)
- [EngagementFlowElementId](#engagementflowelementid)
- [EngagementNbr](#engagementnbr)
- [EngagementNotesTxt](#engagementnotestxt)
- [EngagementPublicationId](#engagementpublicationid)
- [EngagementTypeId](#engagementtypeid)
- [EngagementVehicleId](#engagementvehicleid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [FlowElementRunId](#flowelementrunid)
- [FlowQueuedDateTime](#flowqueueddatetime)
- [GeographicRegion](#geographicregion)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalEngagementActorId](#internalengagementactorid)
- [InternalOrganizationId](#internalorganizationid)
- [InvocableAcceptedDateTime](#invocableaccepteddatetime)
- [IPAddress](#ipaddress)
- [IsFalseBounce](#isfalsebounce)
- [IspFirstAttemptDateTime](#ispfirstattemptdatetime)
- [IsSyntheticCcEnabled](#issyntheticccenabled)
- [IsTestSend](#istestsend)
- [KQ_AccountContactId](#kq_accountcontactid)
- [KQ_AiAgentSessionId](#kq_aiagentsessionid)
- [KQ_BulkEmailMessageId](#kq_bulkemailmessageid)
- [KQ_CaseId](#kq_caseid)
- [KQ_ContactPointId](#kq_contactpointid)
- [KQ_ConversationId](#kq_conversationid)
- [KQ_DeviceLocaleId](#kq_devicelocaleid)
- [KQ_EngagementActionId](#kq_engagementactionid)
- [KQ_EngagementAssetId](#kq_engagementassetid)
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
- [KQ_StateProvinceId](#kq_stateprovinceid)
- [LastModifiedDate](#lastmodifieddate)
- [LeadlId](#leadlid)
- [LinkName](#linkname)
- [LinkURL](#linkurl)
- [MarketAudienceId](#marketaudienceid)
- [MarketingEmailListId](#marketingemaillistid)
- [MarketJourneyActivityId](#marketjourneyactivityid)
- [MarketSegmentId](#marketsegmentid)
- [MessagePurposeText](#messagepurposetext)
- [Name](#name)
- [OSModelName](#osmodelname)
- [OSName](#osname)
- [PersonalizationContentId](#personalizationcontentid)
- [PersonalizationRequestId](#personalizationrequestid)
- [RecipientIPAddress](#recipientipaddress)
- [RecipientMessageId](#recipientmessageid)
- [Referrer](#referrer)
- [ReferrerURL](#referrerurl)
- [ReplyToAddress](#replytoaddress)
- [ReplyToName](#replytoname)
- [ResolvedURL](#resolvedurl)
- [SalesOrderId](#salesorderid)
- [SendClassificationId](#sendclassificationid)
- [SendInvokedDateTime](#sendinvokeddatetime)
- [SendTimeAttributes](#sendtimeattributes)
- [SendtimeEmailAddress](#sendtimeemailaddress)
- [SentDateTm](#sentdatetm)
- [SessionId](#sessionid)
- [ShoppingCartId](#shoppingcartid)
- [SmtpEnhancedCode](#smtpenhancedcode)
- [StateProvinceId](#stateprovinceid)
- [StateProvinceTxt](#stateprovincetxt)
- [SubjectLineTxt](#subjectlinetxt)
- [TargetEngagementActorId](#targetengagementactorid)
- [TaskId](#taskid)
- [UnsubscribeReasonText](#unsubscribereasontext)
- [UnsubscribeSourceText](#unsubscribesourcetext)
- [UserAgentText](#useragenttext)
- [WasReceivedByEmailFeaturePhone](#wasreceivedbyemailfeaturephone)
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
- **Description:** The identifier of the AiAgent session that is initiated or is associated with this email engagement.

### BccAddress

- **Field API Name:** `BccAddress__c`
- **Data Type:** TEXT
- **Description:** Contains list of bcc-field addresses for recipient events.

### BounceReasonText

- **Field API Name:** `ssot__BounceReasonText__c`
- **Data Type:** TEXT
- **Description:** A reason for an email message bouncing.

### BounceSubCategory

- **Field API Name:** `BounceSubCategory__c`
- **Data Type:** TEXT
- **Description:** Explanation of why an email bounced, translated from the raw SMTP bounce code/message returned by the receiving mail server.

### BrowserModel

- **Field API Name:** `ssot__BrowserModel__c`
- **Data Type:** TEXT
- **Description:** Model or version of the browser used during the engagement.

### BrowserName

- **Field API Name:** `ssot__BrowserName__c`
- **Data Type:** TEXT
- **Description:** Name of the browser used during the engagement.

### BulkEmailMessageBatchNumber

- **Field API Name:** `ssot__BulkEmailMessageBatchNumber__c`
- **Data Type:** TEXT
- **Description:** Likelihood of contactpoint to subscribe to the email Values include Most Likely, More Likely, Least Likely, Less Likely.

### BulkEmailMessageId

- **Field API Name:** `ssot__BulkEmailMessageId__c`
- **Data Type:** TEXT
- **Description:** A process that sends email messages to a set of recipients.

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Case record.

### CcAddress

- **Field API Name:** `CcAddress__c`
- **Data Type:** TEXT
- **Description:** Contains list of cc-field addresses for recipient events.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CityName

- **Field API Name:** `ssot__CityName__c`
- **Data Type:** TEXT
- **Description:** The city of the recipient derived from the IP address at the time of engagement event.

### ComplaintSourceName

- **Field API Name:** `ssot__ComplaintSourceName__c`
- **Data Type:** TEXT
- **Description:** A description of the origin of a complaint about an email message, such as the customer or a service provider.

### ConsentToken

- **Field API Name:** `ssot__ConsentToken__c`
- **Data Type:** TEXT
- **Description:** PC token is provided by Consent Management when a person chooses to unsubscribe from an email list.

### ContactPointId

- **Field API Name:** `ssot__ContactPointId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ContentImpressionRegion

- **Field API Name:** `ContentImpressionRegion__c`
- **Data Type:** TEXT
- **Description:** Name of the impression region associated with the engagement. Emitted by the ContentImpressionRegion Handlebars helper at content authoring time and attached to each click event. Free-form string set by the content author.

### ConversationId

- **Field API Name:** `ConversationId__c`
- **Data Type:** TEXT
- **Description:** Bi-directional communication that involves two or more participants. It may be uni-channel or omni-channel, involving voice calls, emails, messaging or other forms of communication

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

### DeviceTypeText

- **Field API Name:** `ssot__DeviceTypeText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the device type text.

### DigitalContentComponentId

- **Field API Name:** `ssot__DigitalContentComponentId__c`
- **Data Type:** TEXT
- **Description:** Digital Content / Managed Content may contain a tree of components stored as JSON, each component based on a ComponentDefinition.

### EmailBounceType

- **Field API Name:** `ssot__EmailBounceType__c`
- **Data Type:** TEXT
- **Description:** Types of email bounce include: Soft, Hard.

### EmailClientModel

- **Field API Name:** `ssot__EmailClientModel__c`
- **Data Type:** TEXT
- **Description:** The email address for email client model. Maximum size is 255 characters.

### EmailClientName

- **Field API Name:** `ssot__EmailClientName__c`
- **Data Type:** TEXT
- **Description:** The email address for email client name. Maximum size is 255 characters.

### EmailDomainName

- **Field API Name:** `ssot__EmailDomainName__c`
- **Data Type:** TEXT
- **Description:** Subset of an email address that represents the domain after then @ sign.

### EmailFromAddr

- **Field API Name:** `ssot__EmailFromAddr__c`
- **Data Type:** TEXT
- **Description:** The email address for email from addr.

### EmailFromName

- **Field API Name:** `ssot__EmailFromName__c`
- **Data Type:** TEXT
- **Description:** The Name of the sender profile associated with an email at the time of send.

### EmailMessageId

- **Field API Name:** `ssot__EmailMessageId__c`
- **Data Type:** TEXT
- **Description:** The email message associated with the email engagement.

### EmailName

- **Field API Name:** `ssot__EmailName__c`
- **Data Type:** TEXT
- **Description:** The name of the email message associated at the time of send.

### EmailRecipientSendStatus

- **Field API Name:** `ssot__EmailRecipientSendStatus__c`
- **Data Type:** TEXT
- **Description:** The status of an email send with respect to a particular recipient. Values include Sent, Not Sent, Send Blocked, Send Blocked-Compliance.

### EmailSenderIPAddress

- **Field API Name:** `ssot__EmailSenderIPAddress__c`
- **Data Type:** TEXT
- **Description:** The email address for email sender ipaddress.

### EngagementActionId

- **Field API Name:** `ssot__EngagementActionId__c`
- **Data Type:** TEXT
- **Description:** The engagement action associated with the email engagement.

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

### EngagementFlowElementId

- **Field API Name:** `ssot__EngagementFlowElementId__c`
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
- **Description:** Required. A unique, system-generated identifier for this EmailEngagement record. Maximum size is 36 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### IsFalseBounce

- **Field API Name:** `ssot__IsFalseBounce__c`
- **Data Type:** BOOLEAN
- **Description:** True if the email was initially reported as a bounce (undeliverable) but is later successfully delivered and even interacted with by the recipient.

### IspFirstAttemptDateTime

- **Field API Name:** `IspFirstAttemptDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp (T4) of the first MTA/aggregator send attempt, sourced from the UMS EMAIL-DELIVERY-REPORT exhaust event. It represents the terminal point of the E360 processing pipeline.

### IsSyntheticCcEnabled

- **Field API Name:** `IsSyntheticCcEnabled__c`
- **Data Type:** BOOLEAN
- **Description:** True for Synthetic CC. False for standard email CC scenarios. When enabled only the to-field recipients receive the email and not the cc-field recepients.

### IsTestSend

- **Field API Name:** `ssot__IsTestSend__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is test send.

### KQ_AccountContactId

- **Field API Name:** `KQ_AccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountContactId

### KQ_AiAgentSessionId

- **Field API Name:** `KQ_AiAgentSessionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AiAgentSessionId

### KQ_BulkEmailMessageId

- **Field API Name:** `KQ_BulkEmailMessageId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BulkEmailMessageId

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_ContactPointId

- **Field API Name:** `KQ_ContactPointId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactPointId

### KQ_ConversationId

- **Field API Name:** `KQ_ConversationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConversationId

### KQ_DeviceLocaleId

- **Field API Name:** `KQ_DeviceLocaleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DeviceLocaleId

### KQ_EngagementActionId

- **Field API Name:** `KQ_EngagementActionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementActionId

### KQ_EngagementAssetId

- **Field API Name:** `KQ_EngagementAssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementAssetId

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

### KQ_StateProvinceId

- **Field API Name:** `KQ_StateProvinceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StateProvinceId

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
- **Description:** The URL for link url.

### MarketAudienceId

- **Field API Name:** `ssot__MarketAudienceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MarketingEmailListId

- **Field API Name:** `ssot__MarketingEmailListId__c`
- **Data Type:** TEXT
- **Description:** A set of email addresses that's  used for marketing communications. Usually, the list consists of customers and prospects who have shown interest in or have an existing relationship with a particular brand. Email lists may be static or dynamically generat.

### MarketJourneyActivityId

- **Field API Name:** `ssot__MarketJourneyActivityId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MarketSegmentId

- **Field API Name:** `ssot__MarketSegmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MessagePurposeText

- **Field API Name:** `MessagePurposeText__c`
- **Data Type:** TEXT
- **Description:** The send classification defined at content creation. It's used to enforce queue prioritization and for SLA reporting.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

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

### Referrer

- **Field API Name:** `ssot__Referrer__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the referrer.

### ReferrerURL

- **Field API Name:** `ssot__ReferrerURL__c`
- **Data Type:** TEXT
- **Description:** URL of the referrer website.

### ReplyToAddress

- **Field API Name:** `ReplyToAddress__c`
- **Data Type:** TEXT
- **Description:** The email address used for reply-to.

### ReplyToName

- **Field API Name:** `ReplyToName__c`
- **Data Type:** TEXT
- **Description:** Display name for the reply-to address.

### ResolvedURL

- **Field API Name:** `ssot__ResolvedURL__c`
- **Data Type:** TEXT
- **Description:** The URL for resolved url.

### SalesOrderId

- **Field API Name:** `ssot__SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SendClassificationId

- **Field API Name:** `ssot__SendClassificationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SendInvokedDateTime

- **Field API Name:** `SendInvokedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp (T2) when the E360 Worker was invoked to process the message send.

### SendTimeAttributes

- **Field API Name:** `SendTimeAttributes__c`
- **Data Type:** TEXT
- **Description:** JSON object of the send time attribute names configured in Setup and the values they resolved to for this recipient at the time the message was sent.

### SendtimeEmailAddress

- **Field API Name:** `ssot__SendtimeEmailAddress__c`
- **Data Type:** TEXT
- **Description:** The recipient's email address at the time the email message was sent. Because the ContactPointEmail related to the message is managed by identity resolution, it could change. This field preserves the original email address.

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

### SmtpEnhancedCode

- **Field API Name:** `SmtpEnhancedCode__c`
- **Data Type:** TEXT
- **Description:** SMTP enhanced code from the bounce.

### StateProvinceId

- **Field API Name:** `ssot__StateProvinceId__c`
- **Data Type:** TEXT
- **Description:** The state of the recipient derived from the IP address at the time of engagement event.

### StateProvinceTxt

- **Field API Name:** `ssot__StateProvinceTxt__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the state province txt.

### SubjectLineTxt

- **Field API Name:** `ssot__SubjectLineTxt__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the subject line txt.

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

### UnsubscribeSourceText

- **Field API Name:** `ssot__UnsubscribeSourceText__c`
- **Data Type:** TEXT
- **Description:** The mechanism used to initiate the unsubscribe event such as email reply or unsubscribe link.

### UserAgentText

- **Field API Name:** `ssot__UserAgentText__c`
- **Data Type:** TEXT
- **Description:** Full user agent string identifying the browser, operating system, and device used during the engagement.

### WasReceivedByEmailFeaturePhone

- **Field API Name:** `ssot__WasReceivedByEmailFeaturePhone__c`
- **Data Type:** BOOLEAN
- **Description:** True if a feature phone received the message. Feature phones are older-generation mobile phones and are mostly used in Japan. (Only available for opens and clicks.).

### WebCookieId

- **Field API Name:** `ssot__WebCookieId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### WorkflowId

- **Field API Name:** `ssot__WorkflowId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
