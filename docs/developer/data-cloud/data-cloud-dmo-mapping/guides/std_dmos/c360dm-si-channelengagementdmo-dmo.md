---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 629ec5a02aace05406d03a25783013156a2f4900952e5b5731cfb3513b1f307e
title: Channel Engagement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-channelengagementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-channelengagementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11c59a92b066714f0b5e1d809613cbd8584ec53c9947fb56852ab214a221deaa
products:
  - Data 360
---
# Channel Engagement DMO

A channel engagement represents an interaction with a party through a specific channel, such as an email, a voice call, a meeting, or another engagement.

## Object Properties

**Object API Name:** `ssot__ChannelEngagement__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FlowElementId** has a FOREIGNKEY relationship with the [Flow Element DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-flowelementdmo-dmo.md) `Id` field.
- **CampaignId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.
- **BulkEmailMessageId** has a FOREIGNKEY relationship with the [Bulk Email Message DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-bulkemailmessagedmo-dmo.md) `Id` field.
- **MarketSegmentId** has a FOREIGNKEY relationship with the [Market Segment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketsegmentdmo-dmo.md) `Id` field.
- **MarketJourneyActivityId** has a FOREIGNKEY relationship with the [Market Journey Activity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketjourneyactivitydmo-dmo.md) `Id` field.
- **MarketAudienceId** has a FOREIGNKEY relationship with the [Market Audience DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketaudiencedmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **AccountPlanObjectiveId** has a FOREIGNKEY relationship with the [Account Plan Objective DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplanobjectivedmo-dmo.md) `Id` field.
- **WorkTypeId** has a FOREIGNKEY relationship with the [Work Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-worktypedmo-dmo.md) `Id` field.
- **LeadId** has a FOREIGNKEY relationship with the [Lead DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AccountPlanObjectiveId](#accountplanobjectiveid)
- [ActualEndDateTime](#actualenddatetime)
- [ActualStartDateTime](#actualstartdatetime)
- [BulkEmailMessageId](#bulkemailmessageid)
- [CampaignId](#campaignid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChannelEngagementNumber](#channelengagementnumber)
- [ChannelEngagementType](#channelengagementtype)
- [ConversationId](#conversationid)
- [DataSource](#datasource)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EmailMessageId](#emailmessageid)
- [EndDateTime](#enddatetime)
- [FlowElementId](#flowelementid)
- [Id](#id)
- [InPersonMeetingId](#inpersonmeetingid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_AccountPlanObjectiveId](#kq_accountplanobjectiveid)
- [KQ_BulkEmailMessageId](#kq_bulkemailmessageid)
- [KQ_CampaignId](#kq_campaignid)
- [KQ_FlowElementId](#kq_flowelementid)
- [KQ_Id](#kq_id)
- [KQ_LeadId](#kq_leadid)
- [KQ_LocationId](#kq_locationid)
- [KQ_MarketAudienceId](#kq_marketaudienceid)
- [KQ_MarketJourneyActivityId](#kq_marketjourneyactivityid)
- [KQ_MarketSegmentId](#kq_marketsegmentid)
- [KQ_WorkTypeId](#kq_worktypeid)
- [LastSyncedDateTime](#lastsynceddatetime)
- [LeadId](#leadid)
- [LocationId](#locationid)
- [MailLetterId](#mailletterid)
- [MarketAudienceId](#marketaudienceid)
- [MarketJourneyActivityId](#marketjourneyactivityid)
- [MarketSegmentId](#marketsegmentid)
- [MessagePurpose](#messagepurpose)
- [Name](#name)
- [SocialMessageId](#socialmessageid)
- [SoftwareApplication](#softwareapplication)
- [StartDateTime](#startdatetime)
- [Status](#status)
- [Subject](#subject)
- [VoiceCallId](#voicecallid)
- [WorkTypeId](#worktypeid)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** A reference ID for the account associated with the channel engagement.

### AccountPlanObjectiveId

- **Field API Name:** `AccountPlanObjectiveId__c`
- **Data Type:** TEXT
- **Description:** A reference ID for the account plan objective associated with the engagement.

### ActualEndDateTime

- **Field API Name:** `ActualEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the channel engagement actually ended.

### ActualStartDateTime

- **Field API Name:** `ActualStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the channel engagement actually started.

### BulkEmailMessageId

- **Field API Name:** `ssot__BulkEmailMessageId__c`
- **Data Type:** TEXT
- **Description:** The bulk email message associated with the channel engagement.

### CampaignId

- **Field API Name:** `ssot__CampaignId__c`
- **Data Type:** TEXT
- **Description:** A campaign is an outbound marketing project that you want to plan, manage, and track. It can be a direct mail program, seminar, print advertisement, email, or other type of marketing initiative.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChannelEngagementNumber

- **Field API Name:** `ssot__ChannelEngagementNumber__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for the channel engagement record.

### ChannelEngagementType

- **Field API Name:** `ChannelEngagementType__c`
- **Data Type:** TEXT
- **Description:** The type of channel engagement.

### ConversationId

- **Field API Name:** `ssot__ConversationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSource

- **Field API Name:** `ssot__DataSource__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the data source.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** The text that describes the channel engagement.

### EmailMessageId

- **Field API Name:** `ssot__EmailMessageId__c`
- **Data Type:** TEXT
- **Description:** The email message associated with the channel engagement.

### EndDateTime

- **Field API Name:** `EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the channel engagement ends.

### FlowElementId

- **Field API Name:** `ssot__FlowElementId__c`
- **Data Type:** TEXT
- **Description:** An action in a sequence of actions that comprise a Business Process.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ChannelEngagement record. Maximum size is 36 characters.

### InPersonMeetingId

- **Field API Name:** `ssot__InPersonMeetingId__c`
- **Data Type:** TEXT
- **Description:** The in person meeting associated with the channel engagement.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_AccountPlanObjectiveId

- **Field API Name:** `KQ_AccountPlanObjectiveId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountPlanObjectiveId

### KQ_BulkEmailMessageId

- **Field API Name:** `KQ_BulkEmailMessageId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BulkEmailMessageId

### KQ_CampaignId

- **Field API Name:** `KQ_CampaignId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CampaignId

### KQ_FlowElementId

- **Field API Name:** `KQ_FlowElementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FlowElementId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LeadId

- **Field API Name:** `KQ_LeadId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LeadId

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_MarketAudienceId

- **Field API Name:** `KQ_MarketAudienceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MarketAudienceId

### KQ_MarketJourneyActivityId

- **Field API Name:** `KQ_MarketJourneyActivityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MarketJourneyActivityId

### KQ_MarketSegmentId

- **Field API Name:** `KQ_MarketSegmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MarketSegmentId

### KQ_WorkTypeId

- **Field API Name:** `KQ_WorkTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WorkTypeId

### LastSyncedDateTime

- **Field API Name:** `LastSyncedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the channel engagement was last synchronized from an external source.

### LeadId

- **Field API Name:** `LeadId__c`
- **Data Type:** TEXT
- **Description:** A reference ID for the lead associated with the channel engagement.

### LocationId

- **Field API Name:** `LocationId__c`
- **Data Type:** TEXT
- **Description:** A reference ID for the location associated with the channel engagement.

### MailLetterId

- **Field API Name:** `ssot__MailLetterId__c`
- **Data Type:** TEXT
- **Description:** The mail letter associated with the channel engagement.

### MarketAudienceId

- **Field API Name:** `ssot__MarketAudienceId__c`
- **Data Type:** TEXT
- **Description:** A group of people who share one or more characteristics, grouped together for marketing purposes. Unlike a dynamic Market Segment, members of a market audience determined by the criteria remain static between refresh intervals.

### MarketJourneyActivityId

- **Field API Name:** `ssot__MarketJourneyActivityId__c`
- **Data Type:** TEXT
- **Description:** A step or activity that a customer configures in the Salesforce Journey Builder tool.

### MarketSegmentId

- **Field API Name:** `ssot__MarketSegmentId__c`
- **Data Type:** TEXT
- **Description:** A dynamically derived group of entities who share one or more common characteristics, grouped together for marketing purposes.

### MessagePurpose

- **Field API Name:** `ssot__MessagePurpose__c`
- **Data Type:** TEXT
- **Description:** Determines how consent is checked. Enum values: Transactional ( placing an order implies opt-in for an order confirmation email), Commercial (promotional email requiring opt-in).

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Description of an Engagement Vehicle.

### SocialMessageId

- **Field API Name:** `ssot__SocialMessageId__c`
- **Data Type:** TEXT
- **Description:** The social message associated with the channel engagement.

### SoftwareApplication

- **Field API Name:** `ssot__SoftwareApplication__c`
- **Data Type:** TEXT
- **Description:** Name or identifier of the software application associated with the record.

### StartDateTime

- **Field API Name:** `StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the channel engagement starts.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The current status of the channel engagement.

### Subject

- **Field API Name:** `ssot__Subject__c`
- **Data Type:** TEXT
- **Description:** the topic of the engagement.

### VoiceCallId

- **Field API Name:** `ssot__VoiceCallId__c`
- **Data Type:** TEXT
- **Description:** The voice call associated with the channel engagement.

### WorkTypeId

- **Field API Name:** `WorkTypeId__c`
- **Data Type:** TEXT
- **Description:** A reference ID for the work type associated with the channel engagement.
