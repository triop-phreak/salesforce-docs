---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62bc3e055b6b83877ba5ccd0af8614495734adddd2a2f291d5834435c306e50b
title: Opportunity Influence DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-opportunityinfluencedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunityinfluencedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2399caa6c9c593ff4bf41d7d6d8b736eee874c39003c856e8bb24a4909dd328
products:
  - Data 360
---
# Opportunity Influence DMO

## Object Properties

**Object API Name:** `ssot__OpportunityInfluence__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OpportunityId** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **CampaignId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.
- **EngagementChannelActionId** has a FOREIGNKEY relationship with the [Engagement Channel Action DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchannelactiondmo-dmo.md) `Id` field.


## Fields

- [AttributionModelId](#attributionmodelid)
- [CampaignId](#campaignid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EngagementChannelActionId](#engagementchannelactionid)
- [EngagementChannelTypeId](#engagementchanneltypeid)
- [Id](#id)
- [IndividualId](#individualid)
- [InfluencePercent](#influencepercent)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CampaignId](#kq_campaignid)
- [KQ_EngagementChannelActionId](#kq_engagementchannelactionid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_OpportunityId](#kq_opportunityid)
- [OpportunityId](#opportunityid)
- [PublicationId](#publicationid)
- [PublicationObject](#publicationobject)
- [RevenueShareAmount](#revenueshareamount)
- [SourceId](#sourceid)
- [SourceObject](#sourceobject)

### AttributionModelId

- **Field API Name:** `ssot__AttributionModelId__c`
- **Data Type:** TEXT
- **Description:** TBD depending on whether this becomes a lookup to an Attribution Model DMO.

### CampaignId

- **Field API Name:** `ssot__CampaignId__c`
- **Data Type:** TEXT
- **Description:** A campaign is an outbound marketing project that you want to plan, manage, and track. It can be a direct mail program, seminar, print advertisement, email, or other type of marketing initiative.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementChannelActionId

- **Field API Name:** `ssot__EngagementChannelActionId__c`
- **Data Type:** TEXT
- **Description:** An activity or operation that can be performed for an Engagement Channel Type, and for which there is business interest in recording details. For example, for the SMS Engagement Channel Type, there is business value in the Sent, Delivered and Read actions.

### EngagementChannelTypeId

- **Field API Name:** `ssot__EngagementChannelTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this OpportunityInfluence record. Maximum size is 15 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** Required. The unique identifier for the related Individual record. Maximum size is 15 characters.

### InfluencePercent

- **Field API Name:** `ssot__InfluencePercent__c`
- **Data Type:** DOUBLE
- **Description:** What portion of the revenue can be attributed to the factors defined in the attribution model.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CampaignId

- **Field API Name:** `KQ_CampaignId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CampaignId

### KQ_EngagementChannelActionId

- **Field API Name:** `KQ_EngagementChannelActionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementChannelActionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_OpportunityId

- **Field API Name:** `KQ_OpportunityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OpportunityId

### OpportunityId

- **Field API Name:** `ssot__OpportunityId__c`
- **Data Type:** TEXT
- **Description:** A deal or sale that's  in progress, not yet completed.

### PublicationId

- **Field API Name:** `ssot__PublicationId__c`
- **Data Type:** TEXT
- **Description:** The subtypes of ChannelEngagement including BulkMessage and BulkEmail can be the originating publication that results in the opportunity.

### PublicationObject

- **Field API Name:** `ssot__PublicationObject__c`
- **Data Type:** TEXT
- **Description:** The name of the type of publication object identified in the PublicationId field.

### RevenueShareAmount

- **Field API Name:** `ssot__RevenueShareAmount__c`
- **Data Type:** DOUBLE
- **Description:** The portion of the revenue from the Opportunity that's  attributed to the factors defined in the Attribution Model.

### SourceId

- **Field API Name:** `ssot__SourceId__c`
- **Data Type:** TEXT
- **Description:** The event or object record to which the revenue sharing is attributed. Examples include membership in a campaign, or receipt of an email.

### SourceObject

- **Field API Name:** `ssot__SourceObject__c`
- **Data Type:** TEXT
- **Description:** The name of the object that contains instance record identified by SourceId, for example EmailEngagement or CampaignMember.
