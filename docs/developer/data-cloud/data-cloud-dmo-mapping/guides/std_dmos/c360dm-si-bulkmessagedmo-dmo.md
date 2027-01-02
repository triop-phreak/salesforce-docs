---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dda42652b2a37ae47cd2ab4504ce4402b08140f0c840cf4998db582eb31cbe70
title: Bulk Message DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-bulkmessagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-bulkmessagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d4eaf875fa903b91980a0b8028f7b92b398e40f11890c8088eca991bf6377e1
products:
  - Data 360
---
# Bulk Message DMO

## Object Properties

**Object API Name:** `ssot__BulkMessage__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **MarketSegmentId** has a FOREIGNKEY relationship with the [Market Segment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketsegmentdmo-dmo.md) `Id` field.
- **FlowElementId** has a FOREIGNKEY relationship with the [Flow Element DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-flowelementdmo-dmo.md) `Id` field.
- **DigitalContentId** has a FOREIGNKEY relationship with the [Digital Content DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentdmo-dmo.md) `Id` field.
- **CampaignId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.
- **EngagementChannelId** has a FOREIGNKEY relationship with the [Engagement Channel DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneldmo-dmo.md) `Id` field.
- **CommunicationSubscriptionChannelTypeId** has a FOREIGNKEY relationship with the [Communication Subscription Channel Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-communicationsubscriptionchanneltypedmo-dmo.md) `Id` field.


## Fields

- [CampaignId](#campaignid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChannelEngagementNumber](#channelengagementnumber)
- [CommunicationSubscriptionChannelTypeId](#communicationsubscriptionchanneltypeid)
- [CountryRegion](#countryregion)
- [CustomDomainAddress](#customdomainaddress)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DigitalContentId](#digitalcontentid)
- [DoesTrackClicks](#doestrackclicks)
- [EngagementChannelId](#engagementchannelid)
- [EngagementChannelType](#engagementchanneltype)
- [FlowElementId](#flowelementid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CampaignId](#kq_campaignid)
- [KQ_CommunicationSubscriptionChannelTypeI](#kq_communicationsubscriptionchanneltypei)
- [KQ_DigitalContentId](#kq_digitalcontentid)
- [KQ_EngagementChannelId](#kq_engagementchannelid)
- [KQ_FlowElementId](#kq_flowelementid)
- [KQ_Id](#kq_id)
- [KQ_MarketSegmentId](#kq_marketsegmentid)
- [MarketAudienceId](#marketaudienceid)
- [MarketJourneyActivity](#marketjourneyactivity)
- [MarketSegmentId](#marketsegmentid)
- [MessagePurpose](#messagepurpose)
- [Name](#name)
- [SendMethodType](#sendmethodtype)
- [SoftwareApplication](#softwareapplication)
- [Subject](#subject)

### CampaignId

- **Field API Name:** `ssot__CampaignId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Campaign record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChannelEngagementNumber

- **Field API Name:** `ssot__ChannelEngagementNumber__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for the channel engagement record.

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
- **Description:** Custom domains such as https://www.example.com, allow you to host externally-facing content from your Salesforce Sites. Although your Salesforce org provides the content, it's served on your custom domain, providing a clear branded experience.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DigitalContentId

- **Field API Name:** `ssot__DigitalContentId__c`
- **Data Type:** TEXT
- **Description:** Information created in electronic media, that can be shared across multiple channels.

### DoesTrackClicks

- **Field API Name:** `ssot__DoesTrackClicks__c`
- **Data Type:** TEXT
- **Description:** True if email clicks are tracked.

### EngagementChannelId

- **Field API Name:** `ssot__EngagementChannelId__c`
- **Data Type:** TEXT
- **Description:** contains the Sender Code used in a Bulk Message.

### EngagementChannelType

- **Field API Name:** `ssot__EngagementChannelType__c`
- **Data Type:** TEXT
- **Description:** Type of channel through which the engagement occurred, such as email, SMS, or push notification.

### FlowElementId

- **Field API Name:** `ssot__FlowElementId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this BulkMessage record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### KQ_EngagementChannelId

- **Field API Name:** `KQ_EngagementChannelId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementChannelId

### KQ_FlowElementId

- **Field API Name:** `KQ_FlowElementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FlowElementId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MarketSegmentId

- **Field API Name:** `KQ_MarketSegmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MarketSegmentId

### MarketAudienceId

- **Field API Name:** `ssot__MarketAudienceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### SendMethodType

- **Field API Name:** `ssot__SendMethodType__c`
- **Data Type:** TEXT
- **Description:** The system or technical means by which the email was sent. Expected values: Standard or Triggered.

### SoftwareApplication

- **Field API Name:** `ssot__SoftwareApplication__c`
- **Data Type:** TEXT
- **Description:** Name or identifier of the software application associated with the record.

### Subject

- **Field API Name:** `ssot__Subject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the subject.
