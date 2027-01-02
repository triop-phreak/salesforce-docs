---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 696f03a85a933bf2b44de89664c6767daf674e823f298eab0006079862259325
title: Buying Committee Member DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-buyingcommitteememberdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-buyingcommitteememberdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9efb4116f2209abf0f1746761445935abc18fb7610bd443144d2baff210a6cbc
products:
  - Data 360
---
# Buying Committee Member DMO

Represents a member of a buying committee, including engagement, sentiment, and AI research metadata for that member.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `BuyingCommitteeMember_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BuyingCommitteeId** has a FOREIGNKEY relationship with the [Buying Committee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-buyingcommitteedmo-dmo.md) `Id` field.
- **ContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.


## Fields

- [AddedViaType](#addedviatype)
- [AiInsightTxt](#aiinsighttxt)
- [BuyingCommitteeId](#buyingcommitteeid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompetitorsMentionedTxt](#competitorsmentionedtxt)
- [ConfidenceScoreNbr](#confidencescorenbr)
- [ContactId](#contactid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EngagementMomentumTxt](#engagementmomentumtxt)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BuyingCommitteeId](#kq_buyingcommitteeid)
- [KQ_ContactId](#kq_contactid)
- [KQ_Id](#kq_id)
- [LastResearchedDateTime](#lastresearcheddatetime)
- [RawEngagementScoreNbr](#rawengagementscorenbr)
- [RelationshipRsrchAgntJobId](#relationshiprsrchagntjobid)
- [SentimentTxt](#sentimenttxt)
- [Status](#status)
- [WeightedEngagementScoreNbr](#weightedengagementscorenbr)

### AddedViaType

- **Field API Name:** `AddedViaType__c`
- **Data Type:** TEXT
- **Description:** Indicates whether the member was added by an agent or manually. Possible values are: Agent, Manual.

### AiInsightTxt

- **Field API Name:** `AiInsightTxt__c`
- **Data Type:** TEXT
- **Description:** AI-generated insight about the buying committee member.

### BuyingCommitteeId

- **Field API Name:** `BuyingCommitteeId__c`
- **Data Type:** TEXT
- **Description:** Identifies the buying committee this member belongs to.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompetitorsMentionedTxt

- **Field API Name:** `CompetitorsMentionedTxt__c`
- **Data Type:** TEXT
- **Description:** Competitors mentioned during research on this member. This is an internal field.

### ConfidenceScoreNbr

- **Field API Name:** `ConfidenceScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** Confidence score of the AI relationship research for this member.

### ContactId

- **Field API Name:** `ContactId__c`
- **Data Type:** TEXT
- **Description:** Identifies the contact associated with this buying committee member.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementMomentumTxt

- **Field API Name:** `EngagementMomentumTxt__c`
- **Data Type:** TEXT
- **Description:** The direction of change in this member's weighted engagement score since it was last computed (Positive = increasing, Negative = decreasing, Neutral = unchanged). Written only by the internal scoring service (sfdc-internal context); readable by all, not writable by customers/external API.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BuyingCommitteeId

- **Field API Name:** `KQ_BuyingCommitteeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BuyingCommitteeId

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastResearchedDateTime

- **Field API Name:** `LastResearchedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time this member was last researched. This is an internal field.

### RawEngagementScoreNbr

- **Field API Name:** `RawEngagementScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** Raw engagement score for this buying committee member.

### RelationshipRsrchAgntJobId

- **Field API Name:** `RelationshipRsrchAgntJobId__c`
- **Data Type:** TEXT
- **Description:** Job ID of the triggered AI relationship research work. This is an internal field.

### SentimentTxt

- **Field API Name:** `SentimentTxt__c`
- **Data Type:** TEXT
- **Description:** Sentiment for this buying committee member. Possible values are: Positive, Negative, Neutral.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Status of this buying committee member. Possible values are: Active, Inactive, Pending.

### WeightedEngagementScoreNbr

- **Field API Name:** `WeightedEngagementScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** Weighted engagement score for this buying committee member.
