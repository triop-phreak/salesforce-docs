---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46af958bf533a7022bfe3781c2f661bf1d6935390ba1e74fa41f9b33c49b88d8
title: Campaign Cohort Campaign Ranking DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-campaigncohortcampaignrankingdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigncohortcampaignrankingdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9dbb099e7f086cc962fb3aa48443d4963f7843d9038f21ed825e649ebb3b5ffe
products:
  - Data 360
---
# Campaign Cohort Campaign Ranking DMO

The arbiter's decision on which marketing campaigns best fit each customer cohort, ranked from best to worst fit with a confidence score.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CampaignCohortCampaignRanking_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CampaignCohortId** has a FOREIGNKEY relationship with the [Campaign Cohort DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigncohortdmo-dmo.md) `Id` field.


## Fields

- [ArbiterJobRunIdentifier](#arbiterjobrunidentifier)
- [AssignedMemberCount](#assignedmembercount)
- [CampaignCohortId](#campaigncohortid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CmpnOptimizationPlanIdentifier](#cmpnoptimizationplanidentifier)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [RankingConfidenceNumber](#rankingconfidencenumber)
- [RankingDescription](#rankingdescription)
- [RankNumber](#ranknumber)
- [RecommendationStatus](#recommendationstatus)

### ArbiterJobRunIdentifier

- **Field API Name:** `ArbiterJobRunIdentifier__c`
- **Data Type:** TEXT
- **Description:** The arbiter run that created this record.

### AssignedMemberCount

- **Field API Name:** `AssignedMemberCount__c`
- **Data Type:** DOUBLE
- **Description:** Customers in this cohort given this campaign this run.

### CampaignCohortId

- **Field API Name:** `CampaignCohortId__c`
- **Data Type:** TEXT
- **Description:** Raw identifier of the cohort this ranking applies to; resolved to CampaignCohortDmo via the generated foreign key.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CmpnOptimizationPlanIdentifier

- **Field API Name:** `CmpnOptimizationPlanIdentifier__c`
- **Data Type:** TEXT
- **Description:** Which MES campaign (distinct from the MC CampaignId).

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for this row.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RankingConfidenceNumber

- **Field API Name:** `RankingConfidenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** Model's confidence in this placement, 0-1.

### RankingDescription

- **Field API Name:** `RankingDescription__c`
- **Data Type:** TEXT
- **Description:** Plain-English explanation of the placement (powers "why" text).

### RankNumber

- **Field API Name:** `RankNumber__c`
- **Data Type:** DOUBLE
- **Description:** Placement for this cohort; 1 is the best fit.

### RecommendationStatus

- **Field API Name:** `RecommendationStatus__c`
- **Data Type:** TEXT
- **Description:** Fit verdict. Values: RECOMMENDED, NOT_A_FIT.
