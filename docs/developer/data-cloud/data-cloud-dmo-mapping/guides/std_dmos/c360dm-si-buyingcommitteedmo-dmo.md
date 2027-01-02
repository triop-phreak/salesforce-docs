---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e360b3e6eb4346abede38afa8ff0059a57362b1a4cba8f5bd95161143f9a451
title: Buying Committee DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-buyingcommitteedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-buyingcommitteedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06aad0e7d0e43b29bd096b261d20a74364a97e520faa3ea2b965e5ec7335ea8f
products:
  - Data 360
---
# Buying Committee DMO

Represents a distinct group of buying committee members for an account, including the group's overall completeness, engagement score, and sentiment.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `BuyingCommittee_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AiSummaryTxt](#aisummarytxt)
- [BuyingCommitteeName](#buyingcommitteename)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompletenessPercent](#completenesspercent)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EngagementMomentumTxt](#engagementmomentumtxt)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [LifecycleStatus](#lifecyclestatus)
- [MemberCount](#membercount)
- [SentimentTxt](#sentimenttxt)
- [WeightedEngagementScoreNbr](#weightedengagementscorenbr)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** Identifies the account associated with the buying committee.

### AiSummaryTxt

- **Field API Name:** `AiSummaryTxt__c`
- **Data Type:** TEXT
- **Description:** AI-generated summary of buying committee status, health, and recommended next actions.

### BuyingCommitteeName

- **Field API Name:** `BuyingCommitteeName__c`
- **Data Type:** TEXT
- **Description:** N/A User Provided

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompletenessPercent

- **Field API Name:** `CompletenessPercent__c`
- **Data Type:** DOUBLE
- **Description:** Percentage of required roles that are filled.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** An optional, user-provided description for the buying committee -- free text captured in the create/edit wizard.

### EngagementMomentumTxt

- **Field API Name:** `EngagementMomentumTxt__c`
- **Data Type:** TEXT
- **Description:** The direction of change in the buying committee's weighted engagement score since it was last computed (Positive = increasing, Negative = decreasing, Neutral = unchanged). Written only by the internal scoring service (sfdc-internal context); readable by all, not writable by customers/external API.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LifecycleStatus

- **Field API Name:** `LifecycleStatus__c`
- **Data Type:** TEXT
- **Description:** Lifecycle status from creation through sales handoff. Possible values are: Draft, Waiting, Active, Qualified, Converted, Inactive.

### MemberCount

- **Field API Name:** `MemberCount__c`
- **Data Type:** DOUBLE
- **Description:** Indicates the total number of members in the buying committee.

### SentimentTxt

- **Field API Name:** `SentimentTxt__c`
- **Data Type:** TEXT
- **Description:** Overall sentiment based on conversion insights and engagement data. Possible values are: Positive, Neutral, Negative.

### WeightedEngagementScoreNbr

- **Field API Name:** `WeightedEngagementScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** Indicates the weighted average engagement score of buying committee members.
