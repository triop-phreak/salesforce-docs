---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a339391436a6468092bea46cf47154b2165fe0f9f288f754b64aa1b97cd9f5cd
title: Engagement Topic DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-engagementtopicdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementtopicdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 407c6da023d45d87a5015b6183186e18bab4fad131e8db409dc011a574e57b44
products:
  - Data 360
---
# Engagement Topic DMO

Each Engagement may have multiple topics, which are either: Campaign, Promotion or Opportunity

## Object Properties

**Object API Name:** `ssot__EngagementTopic__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ConversationEntryId** has a FOREIGNKEY relationship with the [Conversation Entry DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-conversationentrydmo-dmo.md) `Id` field.
- **RelatedToId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **CampaignId** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.
- **EngagementId** has a FOREIGNKEY relationship with the [Website Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-websiteengagementdmo-dmo.md) `Id` field.
- **EngagementId** has a FOREIGNKEY relationship with the [Web Search Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-websearchengagementdmo-dmo.md) `Id` field.
- **EngagementId** has a FOREIGNKEY relationship with the [Shopping Cart Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-shoppingcartengagementdmo-dmo.md) `Id` field.
- **EngagementId** has a FOREIGNKEY relationship with the [Product Order Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productorderengagementdmo-dmo.md) `Id` field.
- **EngagementId** has a FOREIGNKEY relationship with the [Product Browse Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productbrowseengagementdmo-dmo.md) `Id` field.
- **EngagementId** has a FOREIGNKEY relationship with the [Message Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-messageengagementdmo-dmo.md) `Id` field.
- **EngagementId** has a FOREIGNKEY relationship with the [Email Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailengagementdmo-dmo.md) `Id` field.
- **EngagementId** has a FOREIGNKEY relationship with the [Device Application Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-deviceapplicationengagementdmo-dmo.md) `Id` field.
- **PromotionId** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.
- **ConvChannelEngagementSummaryId** has a FOREIGNKEY relationship with the [Conv Channel Engagement Summary DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-convchannelengagementsummarydmo-dmo.md) `Id` field.
- **ChannelEngagementId** has a FOREIGNKEY relationship with the [Channel Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-channelengagementdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **ReferralId** has a FOREIGNKEY relationship with the [Referral DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referraldmo-dmo.md) `Id` field.
- **ClaimId** has a FOREIGNKEY relationship with the [Claim DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimdmo-dmo.md) `Id` field.
- **CollectionPlanId** has a FOREIGNKEY relationship with the [Collection Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-collectionplandmo-dmo.md) `Id` field.
- **FinancialAccountId** has a FOREIGNKEY relationship with the [Financial Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountdmo-dmo.md) `Id` field.


## Fields

- [CampaignId](#campaignid)
- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChannelEngagementId](#channelengagementid)
- [ClaimId](#claimid)
- [CollectionPlanId](#collectionplanid)
- [CommentText](#commenttext)
- [ConvChannelEngagementSummaryId](#convchannelengagementsummaryid)
- [ConversationEntryId](#conversationentryid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EngagementId](#engagementid)
- [EngagementTopicGroupId](#engagementtopicgroupid)
- [EngagementTopicName](#engagementtopicname)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [FinancialAccountId](#financialaccountid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CampaignId](#kq_campaignid)
- [KQ_CaseId](#kq_caseid)
- [KQ_ChannelEngagementId](#kq_channelengagementid)
- [KQ_ClaimId](#kq_claimid)
- [KQ_CollectionPlanId](#kq_collectionplanid)
- [KQ_ConvChannelEngagementSummaryId](#kq_convchannelengagementsummaryid)
- [KQ_ConversationEntryId](#kq_conversationentryid)
- [KQ_EngagementId](#kq_engagementid)
- [KQ_FinancialAccountId](#kq_financialaccountid)
- [KQ_Id](#kq_id)
- [KQ_PromotionId](#kq_promotionid)
- [KQ_ReferralId](#kq_referralid)
- [KQ_RelatedToId](#kq_relatedtoid)
- [LastModifiedDate](#lastmodifieddate)
- [OpportunityId](#opportunityid)
- [PromotionId](#promotionid)
- [ReferralId](#referralid)
- [RelatedToId](#relatedtoid)
- [RelatedToObject](#relatedtoobject)

### CampaignId

- **Field API Name:** `ssot__CampaignId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Campaign record.

### CaseId

- **Field API Name:** `CaseId__c`
- **Data Type:** TEXT
- **Description:** A reference ID for the case associated with the engagement topic.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChannelEngagementId

- **Field API Name:** `ChannelEngagementId__c`
- **Data Type:** TEXT
- **Description:** A reference ID for the channel engagement record described by the engagement topic. For an interaction record, this ID identifies the related interaction.

### ClaimId

- **Field API Name:** `ClaimId__c`
- **Data Type:** TEXT
- **Description:** A reference ID for the claim associated with the engagement topic.

### CollectionPlanId

- **Field API Name:** `CollectionPlanId__c`
- **Data Type:** TEXT
- **Description:** A reference ID for the collection plan associated with the engagement topic.

### CommentText

- **Field API Name:** `CommentText__c`
- **Data Type:** TEXT
- **Description:** Text that provides additional details about the engagement topic.

### ConvChannelEngagementSummaryId

- **Field API Name:** `ConvChannelEngagementSummaryId__c`
- **Data Type:** TEXT
- **Description:** A reference ID for the conversation channel engagement summary that contains the engagement topic.

### ConversationEntryId

- **Field API Name:** `ssot__ConversationEntryId__c`
- **Data Type:** TEXT
- **Description:** A single communication, or portion of a communiction with a person, within a broader set of communications. This also stores events such as the end of a call or the dropping of a participant.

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

### EngagementId

- **Field API Name:** `ssot__EngagementId__c`
- **Data Type:** TEXT
- **Description:** The Engagement record which is described by the Engagement Topic. For example an Engagement record that describes an email opened event could have had as a topic a sales campaign.

### EngagementTopicGroupId

- **Field API Name:** `ssot__EngagementTopicGroupId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementTopicName

- **Field API Name:** `EngagementTopicName__c`
- **Data Type:** TEXT
- **Description:** The name of the engagement topic.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FinancialAccountId

- **Field API Name:** `FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** A reference ID for the financial account associated with the engagement topic.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this EngagementTopic record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CampaignId

- **Field API Name:** `KQ_CampaignId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CampaignId

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_ChannelEngagementId

- **Field API Name:** `KQ_ChannelEngagementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ChannelEngagementId

### KQ_ClaimId

- **Field API Name:** `KQ_ClaimId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClaimId

### KQ_CollectionPlanId

- **Field API Name:** `KQ_CollectionPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CollectionPlanId

### KQ_ConvChannelEngagementSummaryId

- **Field API Name:** `KQ_ConvChannelEngagementSummaryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConvChannelEngagementSummaryId

### KQ_ConversationEntryId

- **Field API Name:** `KQ_ConversationEntryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConversationEntryId

### KQ_EngagementId

- **Field API Name:** `KQ_EngagementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementId

### KQ_FinancialAccountId

- **Field API Name:** `KQ_FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FinancialAccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### KQ_ReferralId

- **Field API Name:** `KQ_ReferralId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferralId

### KQ_RelatedToId

- **Field API Name:** `KQ_RelatedToId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedToId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### OpportunityId

- **Field API Name:** `ssot__OpportunityId__c`
- **Data Type:** TEXT
- **Description:** A deal or sale that's  in progress, not yet completed.

### PromotionId

- **Field API Name:** `ssot__PromotionId__c`
- **Data Type:** TEXT
- **Description:** Any type of marketing communication used to inform or persuade target audiences of the relative merits of a product, service, brand or issue.

### ReferralId

- **Field API Name:** `ReferralId__c`
- **Data Type:** TEXT
- **Description:** A reference ID for the referral associated with the engagement topic.

### RelatedToId

- **Field API Name:** `ssot__RelatedToId__c`
- **Data Type:** TEXT
- **Description:** An entity to which the Engagement Topic is related.

### RelatedToObject

- **Field API Name:** `ssot__RelatedToObject__c`
- **Data Type:** TEXT
- **Description:** The name of the entity to which the ID in the Engagement Topic Related To Id field is a reference.
