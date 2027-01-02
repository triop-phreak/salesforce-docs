---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce297849e08fecd4f5116efcb87ec8f944aa71b88b8e83b64d05630c953a7385
title: Voice Call DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-voicecalldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-voicecalldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16cd938dfc62aa24a59d4145bf17ce8a95211dea8b4b9c167d2ce01e1c623005
products:
  - Data 360
---
# Voice Call DMO

Represents a voice call engagement, including call participants, timing, disposition, telephony vendor details, and audio quality metrics.

## Object Properties

**Object API Name:** `ssot__VoiceCall__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **MarketSegmentId** has a FOREIGNKEY relationship with the [Market Segment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketsegmentdmo-dmo.md) `Id` field.
- **MarketJourneyActivityId** has a FOREIGNKEY relationship with the [Market Journey Activity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketjourneyactivitydmo-dmo.md) `Id` field.
- **FlowElementId** has a FOREIGNKEY relationship with the [Flow Element DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-flowelementdmo-dmo.md) `Id` field.
- **ConversationId** has a FOREIGNKEY relationship with the [Conversation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-conversationdmo-dmo.md) `Id` field.
- **RelatedToId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **RelatedToId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **RelatedToId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **RelatedToId** has a FOREIGNKEY relationship with the [Lead DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.md) `Id` field.
- **RelatedToId** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.


## Fields

- [AverageJitterMillisecond](#averagejittermillisecond)
- [AveragePacketLossPercent](#averagepacketlosspercent)
- [CallAcceptedDateTime](#callaccepteddatetime)
- [CallConnectDateTime](#callconnectdatetime)
- [CallDurationSecondsCount](#calldurationsecondscount)
- [CallEndDateTime](#callenddatetime)
- [CallOriginType](#callorigintype)
- [CallQueuedDateTime](#callqueueddatetime)
- [CallResolution](#callresolution)
- [CallStartDateTime](#callstartdatetime)
- [CampaignId](#campaignid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChannelEngagementId](#channelengagementid)
- [ChannelEngagementNumber](#channelengagementnumber)
- [CoachingDrtnSecondsCount](#coachingdrtnsecondscount)
- [ContactCenterId](#contactcenterid)
- [ConversationId](#conversationid)
- [CountryRegion](#countryregion)
- [CreatedDateTime](#createddatetime)
- [CustomerHoldDrtnSecondsCount](#customerholddrtnsecondscount)
- [DataSource](#datasource)
- [DataSourceApplicationName](#datasourceapplicationname)
- [DataSourceId](#datasourceid)
- [DataSourceObject](#datasourceobject)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisconnectReason](#disconnectreason)
- [EngagementChannelType](#engagementchanneltype)
- [FlowElementId](#flowelementid)
- [FromPhoneNumber](#fromphonenumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRecorded](#isrecorded)
- [KQ_ConversationId](#kq_conversationid)
- [KQ_FlowElementId](#kq_flowelementid)
- [KQ_Id](#kq_id)
- [KQ_MarketJourneyActivityId](#kq_marketjourneyactivityid)
- [KQ_MarketSegmentId](#kq_marketsegmentid)
- [KQ_RelatedToId](#kq_relatedtoid)
- [LongestHoldDrtnSecondsCount](#longestholddrtnsecondscount)
- [MarketAudienceId](#marketaudienceid)
- [MarketJourneyActivity](#marketjourneyactivity)
- [MarketJourneyActivityId](#marketjourneyactivityid)
- [MarketSegmentId](#marketsegmentid)
- [MaximumJitterMillisecond](#maximumjittermillisecond)
- [MaximumPacketLossPercent](#maximumpacketlosspercent)
- [MessagePurpose](#messagepurpose)
- [Name](#name)
- [NextVoiceCallId](#nextvoicecallid)
- [NumberOfHoldsQuantity](#numberofholdsquantity)
- [OwnerId](#ownerid)
- [PreviousVoiceCallId](#previousvoicecallid)
- [QualityScoreNumber](#qualityscorenumber)
- [QueueName](#queuename)
- [RelatedToId](#relatedtoid)
- [RelatedToObject](#relatedtoobject)
- [SoftwareApplication](#softwareapplication)
- [Subject](#subject)
- [ToPhoneNumber](#tophonenumber)
- [VendorCallKeyText](#vendorcallkeytext)
- [VendorParentCallKeyText](#vendorparentcallkeytext)
- [VoiceCallCostAmount](#voicecallcostamount)
- [VoiceCallDisposition](#voicecalldisposition)
- [VoiceCallType](#voicecalltype)
- [VoiceCallVendorType](#voicecallvendortype)
- [VoiceMessageText](#voicemessagetext)
- [WebSession](#websession)

### AverageJitterMillisecond

- **Field API Name:** `AverageJitterMillisecond__c`
- **Data Type:** DOUBLE
- **Description:** Average inter-arrival jitter of RTP packets on the customer leg over the entire call duration, in milliseconds. Higher values indicate inconsistent packet timing, which can cause audio choppiness.

### AveragePacketLossPercent

- **Field API Name:** `AveragePacketLossPercent__c`
- **Data Type:** PERCENT
- **Description:** Average percentage of RTP packets lost on the customer leg over the entire call duration. A higher value indicates sustained network degradation that typically causes audible audio gaps.

### CallAcceptedDateTime

- **Field API Name:** `ssot__CallAcceptedDateTime__c`
- **Data Type:** DATETIME
- **Description:** For Sales Dialer, this field represents the date and time (in UTC) when the call was connected.

### CallConnectDateTime

- **Field API Name:** `ssot__CallConnectDateTime__c`
- **Data Type:** DATETIME
- **Description:** For Sales Dialer, this field represents the date and time (in UTC) when the call was connected.

### CallDurationSecondsCount

- **Field API Name:** `ssot__CallDurationSecondsCount__c`
- **Data Type:** DOUBLE
- **Description:** The total duration (in seconds) of the call.

### CallEndDateTime

- **Field API Name:** `ssot__CallEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time (in UTC) when the call ended.

### CallOriginType

- **Field API Name:** `ssot__CallOriginType__c`
- **Data Type:** TEXT
- **Description:** Information about how this call originated. Possible values are: - Preview—Preview dialer - Progressive—Progressive dialer. - Voicemail—Voicemail call. Maximum size is 15 characters.

### CallQueuedDateTime

- **Field API Name:** `ssot__CallQueuedDateTime__c`
- **Data Type:** DATETIME
- **Description:** If Service Cloud Voice is enabled, this field represents the date and time (in UTC) when the call was added to a queue to be routed to an agent. Available in API version 48.0 and later.

### CallResolution

- **Field API Name:** `ssot__CallResolution__c`
- **Data Type:** TEXT
- **Description:** The resolution outcome of the call. The default value isResolved, meaning the call was resolved. Available in API version 48.0 and later.

### CallStartDateTime

- **Field API Name:** `ssot__CallStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time (UTC) when the call started.

### CampaignId

- **Field API Name:** `ssot__CampaignId__c`
- **Data Type:** TEXT
- **Description:** Identifier of the marketing campaign associated with the voice call.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChannelEngagementId

- **Field API Name:** `ssot__ChannelEngagementId__c`
- **Data Type:** TEXT
- **Description:** The channel engagement associated with the voice call.

### ChannelEngagementNumber

- **Field API Name:** `ssot__ChannelEngagementNumber__c`
- **Data Type:** TEXT
- **Description:** The number identifying the channel engagement associated with the voice call.

### CoachingDrtnSecondsCount

- **Field API Name:** `ssot__CoachingDrtnSecondsCount__c`
- **Data Type:** DOUBLE
- **Description:** For Sales Dialer, this field represents the total duration (in seconds) of the coaching session.

### ContactCenterId

- **Field API Name:** `ssot__ContactCenterId__c`
- **Data Type:** TEXT
- **Description:** Represents an instace of a system that supports telephony and/or messaging within an organization. Also known as a Call Center.

### ConversationId

- **Field API Name:** `ssot__ConversationId__c`
- **Data Type:** TEXT
- **Description:** If Service Cloud Voice is enabled, this field represents the unique ID of the conversation. This field is only available if call monitoring is enabled. Available in API version 48.0 and later.

### CountryRegion

- **Field API Name:** `ssot__CountryRegion__c`
- **Data Type:** TEXT
- **Description:** The country or region associated with the voice call engagement.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time (UTC) when the voice call record was created in the source system.

### CustomerHoldDrtnSecondsCount

- **Field API Name:** `ssot__CustomerHoldDrtnSecondsCount__c`
- **Data Type:** DOUBLE
- **Description:** The total duration (in seconds) of all the holds that occurred during the voice call.

### DataSource

- **Field API Name:** `ssot__DataSource__c`
- **Data Type:** TEXT
- **Description:** The source Salesforce organization identifier for the voice call record.

### DataSourceApplicationName

- **Field API Name:** `ssot__DataSourceApplicationName__c`
- **Data Type:** TEXT
- **Description:** The name of an application on the data source which created the record. In Data Cloud entities that store records originating in multiple applications, this can be used to filter them. Possible values are: - Sales - Service Maximum size is 255 characters.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObject

- **Field API Name:** `ssot__DataSourceObject__c`
- **Data Type:** TEXT
- **Description:** The source object from which the voice call engagement record originated.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** If Service Cloud Voice is enabled, this field represents a text field where the agent can enter a summary of the call. Available in API version 48.0 and later.

### DisconnectReason

- **Field API Name:** `ssot__DisconnectReason__c`
- **Data Type:** TEXT
- **Description:** If Service Cloud Voice is enabled, this field represents the reason why the voice call was disconnected. The reason is provided by the partner telephony. For Amazon Connect instances, this value is automatically populated through the contact record if you have Contact Center version 13.0 or later. See DisconnectReason in theAmazon Connect            contact records data model pagefor a list of possible reasons why a voice call may be disconnected. For all other partner telephony models, configure this feature through thedisconnectReasonparameter in the Update a Voice Call Record Telephony Integration API. Available in API version 59.0 and later.

### EngagementChannelType

- **Field API Name:** `ssot__EngagementChannelType__c`
- **Data Type:** TEXT
- **Description:** The communication channel type associated with the voice call engagement.

### FlowElementId

- **Field API Name:** `ssot__FlowElementId__c`
- **Data Type:** TEXT
- **Description:** Identifier of the business process flow element associated with the voice call.

### FromPhoneNumber

- **Field API Name:** `ssot__FromPhoneNumber__c`
- **Data Type:** TEXT
- **Description:** The number of the user who initiated the call.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this VoiceCall record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRecorded

- **Field API Name:** `ssot__IsRecorded__c`
- **Data Type:** BOOLEAN
- **Description:** Whether a Voice Call Recording record was created (true) or not (false) for this voice call. The default value isfalse. Available in API version 44.0 and later.

### KQ_ConversationId

- **Field API Name:** `KQ_ConversationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConversationId

### KQ_FlowElementId

- **Field API Name:** `KQ_FlowElementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FlowElementId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MarketJourneyActivityId

- **Field API Name:** `KQ_MarketJourneyActivityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MarketJourneyActivityId

### KQ_MarketSegmentId

- **Field API Name:** `KQ_MarketSegmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MarketSegmentId

### KQ_RelatedToId

- **Field API Name:** `KQ_RelatedToId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedToId

### LongestHoldDrtnSecondsCount

- **Field API Name:** `ssot__LongestHoldDrtnSecondsCount__c`
- **Data Type:** DOUBLE
- **Description:** The longest hold duration (in seconds) that occurred during the call.

### MarketAudienceId

- **Field API Name:** `ssot__MarketAudienceId__c`
- **Data Type:** TEXT
- **Description:** Identifier of the marketing audience associated with the voice call.

### MarketJourneyActivity

- **Field API Name:** `ssot__MarketJourneyActivity__c`
- **Data Type:** TEXT
- **Description:** The marketing journey activity associated with the voice call engagement.

### MarketJourneyActivityId

- **Field API Name:** `ssot__MarketJourneyActivityId__c`
- **Data Type:** TEXT
- **Description:** Identifier of the marketing journey activity associated with the voice call.

### MarketSegmentId

- **Field API Name:** `ssot__MarketSegmentId__c`
- **Data Type:** TEXT
- **Description:** Identifier of the marketing segment associated with the voice call.

### MaximumJitterMillisecond

- **Field API Name:** `MaximumJitterMillisecond__c`
- **Data Type:** DOUBLE
- **Description:** Maximum inter-arrival jitter of RTP packets on the customer leg, measured over rolling ~5-second windows during the call, in milliseconds. Captures transient jitter spikes that the call-wide average can hide.

### MaximumPacketLossPercent

- **Field API Name:** `MaximumPacketLossPercent__c`
- **Data Type:** PERCENT
- **Description:** Maximum percentage of RTP packets lost on the customer leg, measured over rolling ~5-second windows during the call. Captures bursty packet loss that the call-wide average can hide.

### MessagePurpose

- **Field API Name:** `ssot__MessagePurpose__c`
- **Data Type:** TEXT
- **Description:** The purpose of the communication, such as transactional or commercial, used to determine consent requirements.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the voice call record in the source system.

### NextVoiceCallId

- **Field API Name:** `ssot__NextVoiceCallId__c`
- **Data Type:** TEXT
- **Description:** The unique ID of the next call if the call was transferred to another agent. If a transfer or callback didn't occur, this value is null.

### NumberOfHoldsQuantity

- **Field API Name:** `ssot__NumberOfHoldsQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of times the customer was put on hold.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** The unique ID of the user who owns the voice call record.

### PreviousVoiceCallId

- **Field API Name:** `ssot__PreviousVoiceCallId__c`
- **Data Type:** TEXT
- **Description:** The unique ID of the previous call if the call was transferred from another agent. If a transfer or callback didn't occur, this value is null.

### QualityScoreNumber

- **Field API Name:** `QualityScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** The value of the Mean Opinion Score (MOS) that measures voice call quality.

### QueueName

- **Field API Name:** `ssot__QueueName__c`
- **Data Type:** TEXT
- **Description:** If Service Cloud Voice is enabled, this field represents the name of the agent queue. Available in API version 49.0 and later.

### RelatedToId

- **Field API Name:** `ssot__RelatedToId__c`
- **Data Type:** TEXT
- **Description:** The unique ID of the related record. Associates the VoiceCall record to a standard or custom object record. For example, Account, Case, Contact, Lead, and Opportunity. This is a polymorphic relationship field. Maximum size is 15 characters.

### RelatedToObject

- **Field API Name:** `ssot__RelatedToObject__c`
- **Data Type:** TEXT
- **Description:** Name of the related object of Voice Call.

### SoftwareApplication

- **Field API Name:** `ssot__SoftwareApplication__c`
- **Data Type:** TEXT
- **Description:** The software application associated with the voice call engagement.

### Subject

- **Field API Name:** `ssot__Subject__c`
- **Data Type:** TEXT
- **Description:** The name of the voice call record. For example, VC-00000001.

### ToPhoneNumber

- **Field API Name:** `ssot__ToPhoneNumber__c`
- **Data Type:** TEXT
- **Description:** The recipient of the call. For inbound, transfer, and callback calls, this value is the agent's number. For outbound calls, this value is the customer's number.

### VendorCallKeyText

- **Field API Name:** `ssot__VendorCallKeyText__c`
- **Data Type:** TEXT
- **Description:** The telephony vendor's identifier for the voice call.

### VendorParentCallKeyText

- **Field API Name:** `ssot__VendorParentCallKeyText__c`
- **Data Type:** TEXT
- **Description:** The telephony vendor's identifier for the parent call when the call has multiple legs.

### VoiceCallCostAmount

- **Field API Name:** `ssot__VoiceCallCostAmount__c`
- **Data Type:** DOUBLE
- **Description:** The cost of the phone call.

### VoiceCallDisposition

- **Field API Name:** `ssot__VoiceCallDisposition__c`
- **Data Type:** TEXT
- **Description:** The status of a voice call. Values are: New, In-Progress and Completed.

### VoiceCallType

- **Field API Name:** `ssot__VoiceCallType__c`
- **Data Type:** TEXT
- **Description:** The type of call. For Sales Dialer, possible values are: - Bridge - Coach - Inbound - Internal - Outbound For Service Cloud Voice, possible values are: - Callback - Consult - Inbound - InternalCall - Outbound - Transfer Maximum size is 15 characters.

### VoiceCallVendorType

- **Field API Name:** `ssot__VoiceCallVendorType__c`
- **Data Type:** TEXT
- **Description:** The type of dialer vendor. For Service Cloud Voice, this field is always set to ContactCenter. Maximum size is 15 characters.

### VoiceMessageText

- **Field API Name:** `ssot__VoiceMessageText__c`
- **Data Type:** TEXT
- **Description:** Text representation of the phone message.

### WebSession

- **Field API Name:** `ssot__WebSession__c`
- **Data Type:** TEXT
- **Description:** this attribute added so that the production field 'Web Session'/'WebSession' can be updated with the label 'Do Not Use.
