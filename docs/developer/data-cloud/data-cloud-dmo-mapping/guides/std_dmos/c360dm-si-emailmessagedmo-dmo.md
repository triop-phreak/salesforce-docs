---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca75582296bc007e8516f2970a10ba4571e5e9f2a383a3abedd6846dac92fee2
title: Email Message DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-emailmessagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailmessagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44daa42d24f55ad1851182f5412e1ba890441a12fac03e1f2dda988869f33ea9
products:
  - Data 360
---
# Email Message DMO

## Object Properties

**Object API Name:** `ssot__EmailMessage__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ChannelEngagementId** has a FOREIGNKEY relationship with the [Channel Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-channelengagementdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **RelatedToId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **EmailTemplateId** has a FOREIGNKEY relationship with the [Email Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailtemplatedmo-dmo.md) `Id` field.
- **PresentationId** has a FOREIGNKEY relationship with the [Presentation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-presentationdmo-dmo.md) `Id` field.
- **SenderTerritoryId** has a FOREIGNKEY relationship with the [Sales Territory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesterritorydmo-dmo.md) `Id` field.
- **SenderUserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **SentToContactPointEmailId** has a FOREIGNKEY relationship with the [Contact Point Email DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointemaildmo-dmo.md) `Id` field.
- **ToIndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **CommSubscriptionConsentId** has a FOREIGNKEY relationship with the [Communication Subscription Consent DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-communicationsubscriptionconsentdmo-dmo.md) `Id` field.
- **SourceReferenceRecordId** has a FOREIGNKEY relationship with the [Visit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-visitdmo-dmo.md) `Id` field.
- **SourceReferenceRecordId** has a FOREIGNKEY relationship with the [Managed Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventdmo-dmo.md) `Id` field.
- **SourceReferenceRecordId** has a FOREIGNKEY relationship with the [Task DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taskdmo-dmo.md) `Id` field.


## Fields

- [BodyAttachmentIdentifier](#bodyattachmentidentifier)
- [BouncedDateTime](#bounceddatetime)
- [BouncedReasonDesc](#bouncedreasondesc)
- [CancelledDateTime](#cancelleddatetime)
- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChannelEngagementId](#channelengagementid)
- [ChannelEngagementNumber](#channelengagementnumber)
- [CommSubscriptionConsentId](#commsubscriptionconsentid)
- [CountryRegion](#countryregion)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmailHeaderText](#emailheadertext)
- [EmailLanguageCode](#emaillanguagecode)
- [EmailMessageText](#emailmessagetext)
- [EmailStatus](#emailstatus)
- [EmailSubjectText](#emailsubjecttext)
- [EmailTemplateId](#emailtemplateid)
- [EmailThreadId](#emailthreadid)
- [EngagementChannelType](#engagementchanneltype)
- [ErrorMessageText](#errormessagetext)
- [ExternalBCCEmailAddressListText](#externalbccemailaddresslisttext)
- [FailedAttemptCount](#failedattemptcount)
- [FirstOpenDateTime](#firstopendatetime)
- [FromAddress](#fromaddress)
- [FromName](#fromname)
- [FromUserEmailAddress](#fromuseremailaddress)
- [HasRelatedDocument](#hasrelateddocument)
- [HTMLBodyText](#htmlbodytext)
- [Id](#id)
- [InternalBccEmailAddressListText](#internalbccemailaddresslisttext)
- [InternalCCEmailAddressListText](#internalccemailaddresslisttext)
- [InternalOrganizationId](#internalorganizationid)
- [IsBounced](#isbounced)
- [IsConsentIgnored](#isconsentignored)
- [IsHtmlBody](#ishtmlbody)
- [IsIncoming](#isincoming)
- [IsOpened](#isopened)
- [IsPrivateDraft](#isprivatedraft)
- [IsTracked](#istracked)
- [KQ_CaseId](#kq_caseid)
- [KQ_ChannelEngagementId](#kq_channelengagementid)
- [KQ_CommSubscriptionConsentId](#kq_commsubscriptionconsentid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_EmailTemplateId](#kq_emailtemplateid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_PresentationId](#kq_presentationid)
- [KQ_RelatedToId](#kq_relatedtoid)
- [KQ_SenderTerritoryId](#kq_senderterritoryid)
- [KQ_SenderUserId](#kq_senderuserid)
- [KQ_SentToContactPointEmailId](#kq_senttocontactpointemailid)
- [KQ_SourceReferenceRecordId](#kq_sourcereferencerecordid)
- [KQ_ToIndividualId](#kq_toindividualid)
- [LastEventDateTime](#lasteventdatetime)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [LatestOpenDateTime](#latestopendatetime)
- [MarketJourneyActivity](#marketjourneyactivity)
- [MessageDate](#messagedate)
- [MessagePurpose](#messagepurpose)
- [Name](#name)
- [PresentationId](#presentationid)
- [RelatedToId](#relatedtoid)
- [RelatedToObject](#relatedtoobject)
- [ReplyToAddress](#replytoaddress)
- [ReplyToEmailMessageId](#replytoemailmessageid)
- [ResponseStatus](#responsestatus)
- [ScheduledDateTime](#scheduleddatetime)
- [SenderTerritoryId](#senderterritoryid)
- [SenderUserId](#senderuserid)
- [SentDateTime](#sentdatetime)
- [SentToContactPointEmailId](#senttocontactpointemailid)
- [SoftwareApplication](#softwareapplication)
- [SourceReferenceRecordId](#sourcereferencerecordid)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [SourceSystemName](#sourcesystemname)
- [Status](#status)
- [Subject](#subject)
- [ToEmailAddressListText](#toemailaddresslisttext)
- [ToIndividualId](#toindividualid)
- [UrgencyType](#urgencytype)

### BodyAttachmentIdentifier

- **Field API Name:** `BodyAttachmentIdentifier__c`
- **Data Type:** TEXT
- **Description:** The attachment record that contains the formatted email body content.

### BouncedDateTime

- **Field API Name:** `BouncedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the email bounced and wasn't delivered to the recipient.

### BouncedReasonDesc

- **Field API Name:** `BouncedReasonDesc__c`
- **Data Type:** TEXT
- **Description:** The reason the email bounced, such as an invalid address or full mailbox.

### CancelledDateTime

- **Field API Name:** `CancelledDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the email was canceled.

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** ID of the case that’s associated with the email. This is a relationship field. Maximum size is 36 characters.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChannelEngagementId

- **Field API Name:** `ssot__ChannelEngagementId__c`
- **Data Type:** TEXT
- **Description:** The channel engagement associated with the email message.

### ChannelEngagementNumber

- **Field API Name:** `ssot__ChannelEngagementNumber__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for the channel engagement record.

### CommSubscriptionConsentId

- **Field API Name:** `CommSubscriptionConsentId__c`
- **Data Type:** TEXT
- **Description:** The communication subscription consent record that captured the recipient's opt-in or opt-out preferences when the email was initiated.

### CountryRegion

- **Field API Name:** `ssot__CountryRegion__c`
- **Data Type:** TEXT
- **Description:** Country or region associated with the record or engagement.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** User who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

### CreatedDateTime

- **Field API Name:** `ssot__CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the email was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EmailHeaderText

- **Field API Name:** `ssot__EmailHeaderText__c`
- **Data Type:** TEXT
- **Description:** The Internet message headers of the incoming email. Used for debugging and tracing purposes. Doesn’t apply to outgoing emails. Maximum size is 255 characters.

### EmailLanguageCode

- **Field API Name:** `EmailLanguageCode__c`
- **Data Type:** TEXT
- **Description:** The language the email was sent in, based on the linked email template.

### EmailMessageText

- **Field API Name:** `ssot__EmailMessageText__c`
- **Data Type:** TEXT
- **Description:** Required. The body of the email in plain text format. If TextBody isn’t set, then it’s extracted from HtmlBody. You can’t send emails unless at least one of these fields has content. - Subject field - HTML Body or Text Body field As the sender, you can provide the content, or it can be automatically inserted using predefined values. An email template can also include the content for these fields. Maximum size is 255 characters.

### EmailStatus

- **Field API Name:** `ssot__EmailStatus__c`
- **Data Type:** TEXT
- **Description:** The current state of an email message, which progresses through different stages depending on whether it was sent or received. This information is tracked in greater detail in the Email Engagement entity.

### EmailSubjectText

- **Field API Name:** `ssot__EmailSubjectText__c`
- **Data Type:** TEXT
- **Description:** Text of the email subject line.

### EmailTemplateId

- **Field API Name:** `EmailTemplateId__c`
- **Data Type:** TEXT
- **Description:** The email template used to compose the message.

### EmailThreadId

- **Field API Name:** `ssot__EmailThreadId__c`
- **Data Type:** TEXT
- **Description:** Identifier of an email thread that this email message belongs to.

### EngagementChannelType

- **Field API Name:** `ssot__EngagementChannelType__c`
- **Data Type:** TEXT
- **Description:** Type of channel through which the engagement occurred, such as email, SMS, or push notification.

### ErrorMessageText

- **Field API Name:** `ErrorMessageText__c`
- **Data Type:** TEXT
- **Description:** The error message generated if the email failed to send.

### ExternalBCCEmailAddressListText

- **Field API Name:** `ssot__ExternalBCCEmailAddressListText__c`
- **Data Type:** TEXT
- **Description:** A delimited list of email addresses that were included in the Blind Copy (BCC) list, where the email addresses are external to the organization's domain.

### FailedAttemptCount

- **Field API Name:** `FailedAttemptCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of failed attempts to send the email.

### FirstOpenDateTime

- **Field API Name:** `ssot__FirstOpenDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date the email was first opened.

### FromAddress

- **Field API Name:** `ssot__FromAddress__c`
- **Data Type:** TEXT
- **Description:** The address that originated the email. When using this field, specify an email address that exists in EmailMessageRelation, with aRelationTypeofFromAddress.

### FromName

- **Field API Name:** `ssot__FromName__c`
- **Data Type:** TEXT
- **Description:** The sender’s name. When using this field, specify an email address that exists in EmailMessageRelation, with aRelationTypeofFromAddress.

### FromUserEmailAddress

- **Field API Name:** `FromUserEmailAddress__c`
- **Data Type:** EMAIL
- **Description:** The email address from which the email was sent.

### HasRelatedDocument

- **Field API Name:** `ssot__HasRelatedDocument__c`
- **Data Type:** TEXT
- **Description:** True if attachments/documents exist in the Email Document entity related to this email message.

### HTMLBodyText

- **Field API Name:** `ssot__HTMLBodyText__c`
- **Data Type:** TEXT
- **Description:** The body of the email in HTML format. You can’t send emails unless at least one of these fields has content. - Subject field - HTML Body or Text Body field As the sender, you can provide the content, or it can be automatically inserted using predefined values. An email template can also include the content for these fields. Maximum size is 255 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this EmailMessage record. Maximum size is 36 characters.

### InternalBccEmailAddressListText

- **Field API Name:** `ssot__InternalBccEmailAddressListText__c`
- **Data Type:** TEXT
- **Description:** A delimited list of email addresses that were included in the Blind Copy (BCC) list, where the email addresses are internal to the organization's domain.

### InternalCCEmailAddressListText

- **Field API Name:** `ssot__InternalCCEmailAddressListText__c`
- **Data Type:** TEXT
- **Description:** A string array of email addresses for recipients who were sent a carbon copy of the email message. Include only email addresses that aren’t associated with Contact, Lead, or User records in Salesforce. If the recipient is a contact, lead, or user, add their ID to the CcIds field instead of adding their email address to the CcAddress field. Then the email message is automatically associated with the contact, lead, or user. You can’t send emails unless there’s at least one recipient. Maximum size is 255 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsBounced

- **Field API Name:** `ssot__IsBounced__c`
- **Data Type:** TEXT
- **Description:** Whether the email bounced.

### IsConsentIgnored

- **Field API Name:** `IsConsentIgnored__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether recipient consent preferences were bypassed for this email, such as for mandatory recall notices.

### IsHtmlBody

- **Field API Name:** `IsHtmlBody__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the email body is in HTML format.

### IsIncoming

- **Field API Name:** `ssot__IsIncoming__c`
- **Data Type:** TEXT
- **Description:** Indicates whether the email is incoming (true) or sent (false).

### IsOpened

- **Field API Name:** `ssot__IsOpened__c`
- **Data Type:** TEXT
- **Description:** Whether the email was opened.

### IsPrivateDraft

- **Field API Name:** `ssot__IsPrivateDraft__c`
- **Data Type:** TEXT
- **Description:** IfIsPrivateDraftis set totrue, then only theCreatedByIduser can view, update, and send this email draft. IfIsPrivateDraftis set tofalse, then any user with permissions to work on the case can see these drafts. After the email is sent, then this field is updated to befalse. Public drafts are loaded and visible in Salesforce Classic while Private Drafts are only used in Lightning Experience.

### IsTracked

- **Field API Name:** `ssot__IsTracked__c`
- **Data Type:** TEXT
- **Description:** Whether the email is being tracked.

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_ChannelEngagementId

- **Field API Name:** `KQ_ChannelEngagementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ChannelEngagementId

### KQ_CommSubscriptionConsentId

- **Field API Name:** `KQ_CommSubscriptionConsentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CommSubscriptionConsentId

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_EmailTemplateId

- **Field API Name:** `KQ_EmailTemplateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EmailTemplateId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### KQ_PresentationId

- **Field API Name:** `KQ_PresentationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PresentationId

### KQ_RelatedToId

- **Field API Name:** `KQ_RelatedToId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedToId

### KQ_SenderTerritoryId

- **Field API Name:** `KQ_SenderTerritoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SenderTerritoryId

### KQ_SenderUserId

- **Field API Name:** `KQ_SenderUserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SenderUserId

### KQ_SentToContactPointEmailId

- **Field API Name:** `KQ_SentToContactPointEmailId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SentToContactPointEmailId

### KQ_SourceReferenceRecordId

- **Field API Name:** `KQ_SourceReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceReferenceRecordId

### KQ_ToIndividualId

- **Field API Name:** `KQ_ToIndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ToIndividualId

### LastEventDateTime

- **Field API Name:** `LastEventDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the email's status information was last updated.

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** User who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### LatestOpenDateTime

- **Field API Name:** `ssot__LatestOpenDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date the email was most recently opened.

### MarketJourneyActivity

- **Field API Name:** `ssot__MarketJourneyActivity__c`
- **Data Type:** TEXT
- **Description:** Marketing journey activity associated with the engagement or record.

### MessageDate

- **Field API Name:** `ssot__MessageDate__c`
- **Data Type:** DATETIME
- **Description:** The date the email was created.

### MessagePurpose

- **Field API Name:** `ssot__MessagePurpose__c`
- **Data Type:** TEXT
- **Description:** Determines how consent is checked. Enum values: Transactional ( placing an order implies opt-in for an order confirmation email), Commercial (promotional email requiring opt-in).

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### PresentationId

- **Field API Name:** `PresentationId__c`
- **Data Type:** TEXT
- **Description:** The presentation attached to the email by the sales rep.

### RelatedToId

- **Field API Name:** `ssot__RelatedToId__c`
- **Data Type:** TEXT
- **Description:** The RelatedToId represents nonhuman objects such as accounts, opportunities, campaigns, cases, or custom objects. RelatedToIds are polymorphic. Polymorphic means a RelatedToId is equivalent to the ID of a related object.

### RelatedToObject

- **Field API Name:** `ssot__RelatedToObject__c`
- **Data Type:** TEXT
- **Description:** Name of the related object of Email Message.

### ReplyToAddress

- **Field API Name:** `ssot__ReplyToAddress__c`
- **Data Type:** TEXT
- **Description:** Reply to address set on the generated emails.

### ReplyToEmailMessageId

- **Field API Name:** `ssot__ReplyToEmailMessageId__c`
- **Data Type:** TEXT
- **Description:** The ID of the inbound or outbound email message the current email message is a reply to. It’s not possible to reply to a message whose StatusisDraft.

### ResponseStatus

- **Field API Name:** `ResponseStatus__c`
- **Data Type:** TEXT
- **Description:** The recipient's response to an RSVP request from the iCalendar tracking service. Values include Accepted, Declined, and Tentative.

### ScheduledDateTime

- **Field API Name:** `ScheduledDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the email is scheduled to be sent.

### SenderTerritoryId

- **Field API Name:** `SenderTerritoryId__c`
- **Data Type:** TEXT
- **Description:** The territory of the user who sent the email.

### SenderUserId

- **Field API Name:** `SenderUserId__c`
- **Data Type:** TEXT
- **Description:** The user who sent the email.

### SentDateTime

- **Field API Name:** `SentDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the email was sent.

### SentToContactPointEmailId

- **Field API Name:** `SentToContactPointEmailId__c`
- **Data Type:** TEXT
- **Description:** The contact point email record that represents the recipient's email address.

### SoftwareApplication

- **Field API Name:** `ssot__SoftwareApplication__c`
- **Data Type:** TEXT
- **Description:** Name or identifier of the software application associated with the record.

### SourceReferenceRecordId

- **Field API Name:** `SourceReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** A polymorphic reference that links the email to the record that triggered it (such as a Visit, Meeting, or Task). Provides traceability for the communication.

### SourceSystemIdentifier

- **Field API Name:** `SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** An external ID from the source system used to correlate this record with the original.

### SourceSystemName

- **Field API Name:** `SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** The name of the source system where the record originated.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The current status of the email request. Values include Preparing, New, Retry, Success, Failed, and Canceled.

### Subject

- **Field API Name:** `ssot__Subject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the subject.

### ToEmailAddressListText

- **Field API Name:** `ssot__ToEmailAddressListText__c`
- **Data Type:** TEXT
- **Description:** A string array of email addresses for recipients who were sent the email message. Include only email addresses that aren’t associated with Contact, Lead, or User records in Salesforce. If the recipient is a contact, lead, or user, add their ID to the ToIds field instead of adding their email address to the ToAddress field. Then the email message is automatically associated with the contact, lead, or user. You can’t send emails unless there’s at least one recipient. Maximum size is 255 characters.

### ToIndividualId

- **Field API Name:** `ToIndividualId__c`
- **Data Type:** TEXT
- **Description:** The contact that's the recipient of the email.

### UrgencyType

- **Field API Name:** `UrgencyType__c`
- **Data Type:** TEXT
- **Description:** The urgency of the email. Values include Scheduled and Immediate.
