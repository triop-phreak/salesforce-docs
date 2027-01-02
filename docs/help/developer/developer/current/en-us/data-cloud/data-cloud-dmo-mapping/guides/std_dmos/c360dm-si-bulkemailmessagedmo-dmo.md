---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f8217e4ad88c0fbe541eda784aa88c1242489c4cf3de98bb2b9c855177dbc5a
title: Bulk Email Message DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-bulkemailmessagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-bulkemailmessagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a849356574fcd04be839c57ec0de0d220ff38b72feb7fd0c63ac9a334c71ca2b
products:
  - Data 360
---
# Bulk Email Message DMO

## Object Properties

**Object API Name:** `ssot__BulkEmailMessage__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DigitalContentId** has a FOREIGNKEY relationship with the [Digital Content DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentdmo-dmo.md) `Id` field.
- **FlowElementId** has a FOREIGNKEY relationship with the [Flow Element DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-flowelementdmo-dmo.md) `Id` field.
- **EmailContentId** has a FOREIGNKEY relationship with the [Email Content DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailcontentdmo-dmo.md) `Id` field.
- **MarketAudienceId** has a FOREIGNKEY relationship with the [Market Audience DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketaudiencedmo-dmo.md) `Id` field.
- **CampaignId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.
- **MarketSegmentId** has a FOREIGNKEY relationship with the [Market Segment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketsegmentdmo-dmo.md) `Id` field.
- **CommunicationSubscriptionChannelTypeId** has a FOREIGNKEY relationship with the [Communication Subscription Channel Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-communicationsubscriptionchanneltypedmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **ChannelEngagementId** has a FOREIGNKEY relationship with the [Channel Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-channelengagementdmo-dmo.md) `Id` field.
- **MarketingEmailListId** has a FOREIGNKEY relationship with the [Marketing Email List DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketingemaillistdmo-dmo.md) `Id` field.


## Fields

- [BodyText](#bodytext)
- [CampaignId](#campaignid)
- [CcAddress](#ccaddress)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChannelEngagementId](#channelengagementid)
- [ChannelEngagementNumber](#channelengagementnumber)
- [ClickThroughPercent](#clickthroughpercent)
- [ClickToOpenPercent](#clicktoopenpercent)
- [CommunicationSubscriptionChannelTypeId](#communicationsubscriptionchanneltypeid)
- [CountryRegion](#countryregion)
- [CustomDomainAddress](#customdomainaddress)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeliveryPercent](#deliverypercent)
- [DigitalContentId](#digitalcontentid)
- [DoesTrackClicks](#doestrackclicks)
- [DoesTrackOpens](#doestrackopens)
- [EmailContentId](#emailcontentid)
- [EmailPreHeaderText](#emailpreheadertext)
- [EngagementChannelType](#engagementchanneltype)
- [FlowElementId](#flowelementid)
- [FromAddress](#fromaddress)
- [FromName](#fromname)
- [HasAttachment](#hasattachment)
- [HTMLBodyText](#htmlbodytext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsSyntheticCcEnabled](#issyntheticccenabled)
- [KQ_CampaignId](#kq_campaignid)
- [KQ_CommunicationSubscriptionChannelTypeI](#kq_communicationsubscriptionchanneltypei)
- [KQ_DigitalContentId](#kq_digitalcontentid)
- [KQ_EmailContentId](#kq_emailcontentid)
- [KQ_FlowElementId](#kq_flowelementid)
- [KQ_Id](#kq_id)
- [KQ_MarketAudienceId](#kq_marketaudienceid)
- [KQ_MarketSegmentId](#kq_marketsegmentid)
- [KQ_OwnerId](#kq_ownerid)
- [MarketAudienceId](#marketaudienceid)
- [MarketingEmailList](#marketingemaillist)
- [MarketingEmailListId](#marketingemaillistid)
- [MarketJourneyActivity](#marketjourneyactivity)
- [MarketSegmentId](#marketsegmentid)
- [MessagePurpose](#messagepurpose)
- [Name](#name)
- [OpenPercent](#openpercent)
- [OptOutPercent](#optoutpercent)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [ReplyToAddress](#replytoaddress)
- [ReplyToName](#replytoname)
- [ScheduledDate](#scheduleddate)
- [SendMechanismName](#sendmechanismname)
- [SendMethodType](#sendmethodtype)
- [SentDateTime](#sentdatetime)
- [SoftwareApplication](#softwareapplication)
- [Subject](#subject)
- [SuppressFromReports](#suppressfromreports)
- [TotalDeliveredQuantity](#totaldeliveredquantity)
- [TotalHardBounceQuantity](#totalhardbouncequantity)
- [TotalOpensQuantity](#totalopensquantity)
- [TotalRecipientCount](#totalrecipientcount)
- [TotalSentQuantity](#totalsentquantity)
- [TotalSoftBounceQuantity](#totalsoftbouncequantity)
- [TotalSpamComplaintsQuantity](#totalspamcomplaintsquantity)
- [TotalTrackedLinkClicksQuantity](#totaltrackedlinkclicksquantity)
- [UniqueClickThroughPercent](#uniqueclickthroughpercent)
- [UniqueOpensQuantity](#uniqueopensquantity)
- [UniqueOptOutsQuantity](#uniqueoptoutsquantity)
- [UniqueTrackedLinkClicksQuantity](#uniquetrackedlinkclicksquantity)

### BodyText

- **Field API Name:** `ssot__BodyText__c`
- **Data Type:** TEXT
- **Description:** The plain text rendering of the email body.

### CampaignId

- **Field API Name:** `ssot__CampaignId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Campaign record.

### CcAddress

- **Field API Name:** `CcAddress__c`
- **Data Type:** TEXT
- **Description:** Contains a list of cc-field addresses for the bulk message event.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChannelEngagementId

- **Field API Name:** `ssot__ChannelEngagementId__c`
- **Data Type:** TEXT
- **Description:** The channel engagement associated with the bulk email message.

### ChannelEngagementNumber

- **Field API Name:** `ssot__ChannelEngagementNumber__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for the channel engagement record.

### ClickThroughPercent

- **Field API Name:** `ssot__ClickThroughPercent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of emails sent which contained a tracked URL that was clicked by the recipient.

### ClickToOpenPercent

- **Field API Name:** `ssot__ClickToOpenPercent__c`
- **Data Type:** DOUBLE
- **Description:** The quantity of emails where the tracked URL was clicked, compared with the quantity that were opened, expressed as a percentage.

### CommunicationSubscriptionChannelTypeId

- **Field API Name:** `ssot__CommunicationSubscriptionChannelTypeId__c`
- **Data Type:** TEXT
- **Description:** The engagement channel through which you can reach a customer for a communication subscription.

### CountryRegion

- **Field API Name:** `ssot__CountryRegion__c`
- **Data Type:** TEXT
- **Description:** Country or region associated with the record or engagement.

### CustomDomainAddress

- **Field API Name:** `ssot__CustomDomainAddress__c`
- **Data Type:** TEXT
- **Description:** Custom domains such as https://www.example.com, allow you to host externally-facing content from your  Salesforce Sites. Although your Salesforce org provides the content, it's served on your custom domain, providing a clear branded experience.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeliveryPercent

- **Field API Name:** `ssot__DeliveryPercent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of the total number of emails sent that reached the recipient.

### DigitalContentId

- **Field API Name:** `ssot__DigitalContentId__c`
- **Data Type:** TEXT
- **Description:** Information created in electronic media, that can be shared across multiple channels.

### DoesTrackClicks

- **Field API Name:** `ssot__DoesTrackClicks__c`
- **Data Type:** TEXT
- **Description:** True if email clicks are tracked.

### DoesTrackOpens

- **Field API Name:** `ssot__DoesTrackOpens__c`
- **Data Type:** TEXT
- **Description:** True if email opens are tracked.

### EmailContentId

- **Field API Name:** `ssot__EmailContentId__c`
- **Data Type:** TEXT
- **Description:** A reusable email that includes not only template format elements, but text and content.

### EmailPreHeaderText

- **Field API Name:** `ssot__EmailPreHeaderText__c`
- **Data Type:** TEXT
- **Description:** The email preheader. A preheader is the text following the subject line when an email is previewed. A preheader is one of the first three items that a subscriber sees when viewing an email.

### EngagementChannelType

- **Field API Name:** `ssot__EngagementChannelType__c`
- **Data Type:** TEXT
- **Description:** Type of channel through which the engagement occurred, such as email, SMS, or push notification.

### FlowElementId

- **Field API Name:** `ssot__FlowElementId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FromAddress

- **Field API Name:** `ssot__FromAddress__c`
- **Data Type:** TEXT
- **Description:** Email address from which the emails are sent. Read only except when the list email is in a draft state. Validated against user’s addresses.

### FromName

- **Field API Name:** `ssot__FromName__c`
- **Data Type:** TEXT
- **Description:** Name of who the email is from. Read only except when the list email is in a draft state. Validated against user’s addresses. This field is null for emails sent from Account Engagement. Maximum size is 255 characters.

### HasAttachment

- **Field API Name:** `ssot__HasAttachment__c`
- **Data Type:** TEXT
- **Description:** Read only. Indicates whether the bulk email message has attachment (true) or not (false). Defaulted on create and update. Value is true if the list email has an attachment. This field is null for emails sent from Account Engagement.

### HTMLBodyText

- **Field API Name:** `ssot__HTMLBodyText__c`
- **Data Type:** TEXT
- **Description:** The body of the list email. This field is null for emails sent from Account Engagement. List emails can contain up to 32,000 characters for the body. These limits include visible characters and other characters in the email, including markup. Maximum size is 255 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this BulkEmailMessage record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsSyntheticCcEnabled

- **Field API Name:** `IsSyntheticCcEnabled__c`
- **Data Type:** BOOLEAN
- **Description:** True for Synthetic CC. False for standard email CC scenarios. When enabled only the to-field recipients receive the email and not the cc-field recepients.

### KQ_CampaignId

- **Field API Name:** `KQ_CampaignId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CampaignId

### KQ_CommunicationSubscriptionChannelTypeI

- **Field API Name:** `KQ_CommunicationSubscriptionChannelTypeI__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CommunicationSubscriptionChannelTypeI

### KQ_DigitalContentId

- **Field API Name:** `KQ_DigitalContentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DigitalContentId

### KQ_EmailContentId

- **Field API Name:** `KQ_EmailContentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EmailContentId

### KQ_FlowElementId

- **Field API Name:** `KQ_FlowElementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FlowElementId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MarketAudienceId

- **Field API Name:** `KQ_MarketAudienceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MarketAudienceId

### KQ_MarketSegmentId

- **Field API Name:** `KQ_MarketSegmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MarketSegmentId

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### MarketAudienceId

- **Field API Name:** `ssot__MarketAudienceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MarketingEmailList

- **Field API Name:** `ssot__MarketingEmailList__c`
- **Data Type:** TEXT
- **Description:** The email address for marketing email list.

### MarketingEmailListId

- **Field API Name:** `MarketingEmailListId__c`
- **Data Type:** TEXT
- **Description:** A set of email addresses that's  used for marketing communications. Usually, the list consists of customers and prospects who have shown interest in or have an existing relationship with a particular brand. Email lists may be static or dynamic.

### MarketJourneyActivity

- **Field API Name:** `ssot__MarketJourneyActivity__c`
- **Data Type:** TEXT
- **Description:** Marketing journey activity associated with the engagement or record.

### MarketSegmentId

- **Field API Name:** `ssot__MarketSegmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MessagePurpose

- **Field API Name:** `ssot__MessagePurpose__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the message purpose.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### OpenPercent

- **Field API Name:** `ssot__OpenPercent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of the total number of emails sent that were opened.

### OptOutPercent

- **Field API Name:** `ssot__OptOutPercent__c`
- **Data Type:** DOUBLE
- **Description:** The quantity of emails that resulted in usubscribing, compared with the total number sent, expressed as a percentage.

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** The current owner of the email. This field starts as the sending user but ownership can be transferred to another user or user group.

### OwnerObject

- **Field API Name:** `OwnerObject__c`
- **Data Type:** TEXT
- **Description:** The type of object record for the owner. Can be UserDmo or UserGroupDmo.

### ReplyToAddress

- **Field API Name:** `ssot__ReplyToAddress__c`
- **Data Type:** TEXT
- **Description:** Reply to address set on the generated emails.

### ReplyToName

- **Field API Name:** `ReplyToName__c`
- **Data Type:** TEXT
- **Description:** Display name for the reply-to address.

### ScheduledDate

- **Field API Name:** `ssot__ScheduledDate__c`
- **Data Type:** DATETIME
- **Description:** Read only. The date and time of the scheduled date. If null and Status is set to Schedule, defaults to created time.

### SendMechanismName

- **Field API Name:** `ssot__SendMechanismName__c`
- **Data Type:** TEXT
- **Description:** The mechanism used to send this email.

### SendMethodType

- **Field API Name:** `ssot__SendMethodType__c`
- **Data Type:** TEXT
- **Description:** The system or technical means by which the email was sent. Expected values: Standard or Triggered.

### SentDateTime

- **Field API Name:** `SentDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the email send was initiated.

### SoftwareApplication

- **Field API Name:** `ssot__SoftwareApplication__c`
- **Data Type:** TEXT
- **Description:** Name or identifier of the software application associated with the record.

### Subject

- **Field API Name:** `ssot__Subject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the subject.

### SuppressFromReports

- **Field API Name:** `ssot__SuppressFromReports__c`
- **Data Type:** BOOLEAN
- **Description:** True if the record is filtered out of reports.

### TotalDeliveredQuantity

- **Field API Name:** `ssot__TotalDeliveredQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The total number of emails that reached the intended recipient.

### TotalHardBounceQuantity

- **Field API Name:** `ssot__TotalHardBounceQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of emails that were returned due to invalid email address.

### TotalOpensQuantity

- **Field API Name:** `ssot__TotalOpensQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of emails that were opened.

### TotalRecipientCount

- **Field API Name:** `TotalRecipientCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of email addresses the system attempted to send the message to. This number may differ from the number of emails delivered.

### TotalSentQuantity

- **Field API Name:** `ssot__TotalSentQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of email actually sent.

### TotalSoftBounceQuantity

- **Field API Name:** `ssot__TotalSoftBounceQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of emails that were returned by the recipients' email server.

### TotalSpamComplaintsQuantity

- **Field API Name:** `ssot__TotalSpamComplaintsQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The total number of emails that were reported as spam.

### TotalTrackedLinkClicksQuantity

- **Field API Name:** `ssot__TotalTrackedLinkClicksQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The total number of tracked URLs in emails that were opened.

### UniqueClickThroughPercent

- **Field API Name:** `ssot__UniqueClickThroughPercent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of emails sent which contained a tracked URL that was clicked by unique recipients.

### UniqueOpensQuantity

- **Field API Name:** `ssot__UniqueOpensQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of emails that were opened by unique recipients.

### UniqueOptOutsQuantity

- **Field API Name:** `ssot__UniqueOptOutsQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The total number of emails that resulted in recipients unsubscribing.

### UniqueTrackedLinkClicksQuantity

- **Field API Name:** `ssot__UniqueTrackedLinkClicksQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The total number of tracked URLs in emails that were opened by unique recipients.
