---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 209c8745276336c5fdf5f986dc0b933cdc91e2c33f62d2a0e977f7bdcc501ecd
title: Cmpn Party Asgnt Consideration DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-cmpnpartyasgntconsiderationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-cmpnpartyasgntconsiderationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a555a2d5b5deef17f39c09f18162a983377dc9e25a7b26d4b174897aaaa7ef3d
products:
  - Data 360
---
# Cmpn Party Asgnt Consideration DMO

A single evaluation of one party against one campaign during a Marketing Expert arbiter run, capturing the score, scoring strategy, and outcome.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CmpnPartyAsgntConsideration_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CampaignCohortId** has a FOREIGNKEY relationship with the [Campaign Cohort DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigncohortdmo-dmo.md) `Id` field.


## Fields

- [ArbiterJobRunIdentifier](#arbiterjobrunidentifier)
- [CampaignCohortId](#campaigncohortid)
- [CampaignIdentifier](#campaignidentifier)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CmpnOptimizationPlanIdentifier](#cmpnoptimizationplanidentifier)
- [ConsideredDateTime](#considereddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAssigned](#isassigned)
- [OutcomeStatus](#outcomestatus)
- [PartyIdentifier](#partyidentifier)
- [PartyType](#partytype)
- [ScoreNumber](#scorenumber)
- [ScoreStrategyText](#scorestrategytext)
- [UnifiedIndividualIdentifier](#unifiedindividualidentifier)

### ArbiterJobRunIdentifier

- **Field API Name:** `ArbiterJobRunIdentifier__c`
- **Data Type:** TEXT
- **Description:** The arbiter run that created this record.

### CampaignCohortId

- **Field API Name:** `CampaignCohortId__c`
- **Data Type:** TEXT
- **Description:** Raw identifier of the cohort the user belonged to; resolved to CampaignCohortDmo via the generated foreign key.

### CampaignIdentifier

- **Field API Name:** `CampaignIdentifier__c`
- **Data Type:** TEXT
- **Description:** Marketing Cloud campaign identifier.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CmpnOptimizationPlanIdentifier

- **Field API Name:** `CmpnOptimizationPlanIdentifier__c`
- **Data Type:** TEXT
- **Description:** Campaign the user was eligible to receive.

### ConsideredDateTime

- **Field API Name:** `ConsideredDateTime__c`
- **Data Type:** DATETIME
- **Description:** When the consideration happened.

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
- **Description:** Unique identifier for this consideration record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAssigned

- **Field API Name:** `IsAssigned__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the campaign was assigned to the user.

### OutcomeStatus

- **Field API Name:** `OutcomeStatus__c`
- **Data Type:** TEXT
- **Description:** Evaluation outcome. Values: ASSIGNED, NOT_A_FIT, SATURATED, BUDGET_EXHAUSTED.

### PartyIdentifier

- **Field API Name:** `PartyIdentifier__c`
- **Data Type:** TEXT
- **Description:** The individual that was processed.

### PartyType

- **Field API Name:** `PartyType__c`
- **Data Type:** TEXT
- **Description:** Type identifier for the party field. Ex- Individual, Account (possible future use case).

### ScoreNumber

- **Field API Name:** `ScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** Score of the campaign, from its rank in the user's cluster.

### ScoreStrategyText

- **Field API Name:** `ScoreStrategyText__c`
- **Data Type:** TEXT
- **Description:** Which scoring strategy produced the score (MVP: behavioral clustering + LLM ranking).

### UnifiedIndividualIdentifier

- **Field API Name:** `UnifiedIndividualIdentifier__c`
- **Data Type:** TEXT
- **Description:** Unified profile identifier.
