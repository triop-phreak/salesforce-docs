---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fe630c2b94e7d8ace6e50a1703959a2b8f780413ab2430040c83a733d706942
title: Account Score Adjustment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-accountscoreadjustmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountscoreadjustmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e7d17b8eae3f3add62a651c520f0ba5bab2766b209ec5aab0da4e20bb07ff31
products:
  - Data 360
---
# Account Score Adjustment DMO

Represents a single adjustment to a raw engagement score at the account grain, keyed to the Account whose score is being adjusted.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AccountScoreAdjustment_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AdjustmentNumber](#adjustmentnumber)
- [AdjustmentSourceType](#adjustmentsourcetype)
- [AdjustmentType](#adjustmenttype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContextObjectIdentifier](#contextobjectidentifier)
- [ContextObjectType](#contextobjecttype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveDateTime](#effectivedatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [ScoreDimensionType](#scoredimensiontype)
- [ScoringModelIdentifier](#scoringmodelidentifier)
- [SourceFlowIdentifier](#sourceflowidentifier)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The ID of the Account whose engagement score is being adjusted. Cascade-deleted when the parent Account is deleted.

### AdjustmentNumber

- **Field API Name:** `AdjustmentNumber__c`
- **Data Type:** DOUBLE
- **Description:** The scalar value applied to the score. For SET_TO, this is the new baseline (0 resets the score); for MODIFY, a positive or negative delta.

### AdjustmentSourceType

- **Field API Name:** `AdjustmentSourceType__c`
- **Data Type:** TEXT
- **Description:** Captures the business reason for the adjustment for audit purposes. Valid values: OPPORTUNITY_LOST, ANNUAL_RESET, BOT_ACTIVITY, IN_FLOW, AGENT_DERIVED, MANUAL.

### AdjustmentType

- **Field API Name:** `AdjustmentType__c`
- **Data Type:** TEXT
- **Description:** Specifies the operation applied to the score. SET_TO resets to the adjustment value as of the effective date; MODIFY applies a signed delta.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContextObjectIdentifier

- **Field API Name:** `ContextObjectIdentifier__c`
- **Data Type:** TEXT
- **Description:** An optional reference to the business object that scoped this adjustment, such as an Opportunity or Campaign. Not a platform foreign key.

### ContextObjectType

- **Field API Name:** `ContextObjectType__c`
- **Data Type:** TEXT
- **Description:** Identifies the object type referenced by Context Object Identifier. Valid values: ACCOUNT, CAMPAIGN, OPPORTUNITY, OTHER. Null when no context object is set.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveDateTime

- **Field API Name:** `EffectiveDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp from which the adjustment takes effect. For SET_TO, engagement activity on or before this time is excluded from the score calculation.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Unique system-generated identifier for the account score adjustment record. Immutable after ingestion.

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

### ScoreDimensionType

- **Field API Name:** `ScoreDimensionType__c`
- **Data Type:** TEXT
- **Description:** The score dimension this adjustment targets. Constrained to ENGAGEMENT in this release; FIT, INTENT, and OVERALL are modeled for future use.

### ScoringModelIdentifier

- **Field API Name:** `ScoringModelIdentifier__c`
- **Data Type:** TEXT
- **Description:** Identifies the scoring model or ruleset this adjustment applies to. Stored as text since no scoring model entity exists in this release.

### SourceFlowIdentifier

- **Field API Name:** `SourceFlowIdentifier__c`
- **Data Type:** TEXT
- **Description:** Identifies the Salesforce Flow that created this adjustment when authored via a Flow Invocable Action. Null for API- or Completion-Action-authored records.
