---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1cffa591603eee88700747f802f810a705baec5ec95110a0419dc15d89eab3f8
title: Individual Score Adjustment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-individualscoreadjustmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualscoreadjustmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98dc8aa7a172fe5fbccd4be107cc5e943d86210902820dc1ca502f060e253d58
products:
  - Data 360
---
# Individual Score Adjustment DMO

Represents a single adjustment to a raw engagement score at the person grain, consolidating the Lead and Contact score-adjustment records and keyed to the Unified Individual.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `IndividualScoreAdjustment_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SourceRecordIdentifier** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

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
- [KQ_Id](#kq_id)
- [KQ_SourceRecordIdentifier](#kq_sourcerecordidentifier)
- [ScoreDimensionType](#scoredimensiontype)
- [ScoringModelIdentifier](#scoringmodelidentifier)
- [SourceFlowIdentifier](#sourceflowidentifier)
- [SourceRecordIdentifier](#sourcerecordidentifier)
- [SourceRecordType](#sourcerecordtype)

### AdjustmentNumber

- **Field API Name:** `AdjustmentNumber__c`
- **Data Type:** DOUBLE
- **Description:** The single scalar adjustment value, non-null on every row. For SET_TO the target baseline (0 = reset); for MODIFY a signed delta. Meaning governed by Adjustment Type.

### AdjustmentSourceType

- **Field API Name:** `AdjustmentSourceType__c`
- **Data Type:** TEXT
- **Description:** Optional audit field capturing the origin or reason for this adjustment. Not consumed by the scoring Calculated Insight. Valid values: OPPORTUNITY_LOST, ANNUAL_RESET, BOT_ACTIVITY, IN_FLOW, AGENT_DERIVED, MANUAL.

### AdjustmentType

- **Field API Name:** `AdjustmentType__c`
- **Data Type:** TEXT
- **Description:** Operative field the scoring Calculated Insight branches on. SET_TO rebases the raw score to Adjustment Number as of the effective date; MODIFY adds the signed delta.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContextObjectIdentifier

- **Field API Name:** `ContextObjectIdentifier__c`
- **Data Type:** TEXT
- **Description:** Optional polymorphic reference to the business context object that scoped this adjustment. Deliberately NOT a platform FK. Audit and traceability only.

### ContextObjectType

- **Field API Name:** `ContextObjectType__c`
- **Data Type:** TEXT
- **Description:** Polymorphic discriminator identifying the object type referenced by Context Object Identifier. Null when that field is null. Audit and traceability only. Valid values: ACCOUNT, CAMPAIGN, OPPORTUNITY, OTHER.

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
- **Description:** The as-of time the adjustment takes effect. A single value, not a range. For SET_TO it also serves as the engagement cutoff: the Calculated Insight excludes engagement dated at or before this time.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Unique system-generated primary key for the IndividualScoreAdjustmentDmo record. Populated by Data Cloud on ingestion and immutable thereafter.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SourceRecordIdentifier

- **Field API Name:** `KQ_SourceRecordIdentifier__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceRecordIdentifier

### ScoreDimensionType

- **Field API Name:** `ScoreDimensionType__c`
- **Data Type:** TEXT
- **Description:** The score dimension that this adjustment applies to. Release 264 constrains usage to ENGAGEMENT only; FIT, INTENT, and OVERALL are modeled for future use with no schema change required.

### ScoringModelIdentifier

- **Field API Name:** `ScoringModelIdentifier__c`
- **Data Type:** TEXT
- **Description:** Identifies the scoring model (ruleset) the adjustment applies to. Stored as text, not a FK -- no scoring-model entity exists in 264. Mapped straight through from the source BPO.

### SourceFlowIdentifier

- **Field API Name:** `SourceFlowIdentifier__c`
- **Data Type:** TEXT
- **Description:** The Flow that authored the adjustment when written from a Flow Invocable Action. Audit and traceability only; distinct from platform CreatedBy. Null for API- or Completion-Action-authored rows.

### SourceRecordIdentifier

- **Field API Name:** `SourceRecordIdentifier__c`
- **Data Type:** TEXT
- **Description:** The originating BPO record's anchor identifier -- the Lead Id (from LeadScoreAdjustment) or Contact Id (from ContactScoreAdjustment). Provenance only.

### SourceRecordType

- **Field API Name:** `SourceRecordType__c`
- **Data Type:** TEXT
- **Description:** Discriminator indicating the source BPO grain that produced this row. One of LEAD or CONTACT, identifying which person-grain BPO originated the record.
