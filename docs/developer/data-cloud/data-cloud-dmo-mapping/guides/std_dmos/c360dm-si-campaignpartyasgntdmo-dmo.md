---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71f76c0102127c24cf8d6386e057bef01934c85b56da19eab59c87d8c3beeabd
title: Campaign Party Asgnt DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-campaignpartyasgntdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaignpartyasgntdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be9cf747534ade16870b89e1e5f7e895f7d57d29a0bebf2fba7c3761dfee140b
products:
  - Data 360
---
# Campaign Party Asgnt DMO

The assignment of one campaign to one party produced by a Marketing Expert arbiter run.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CampaignPartyAsgnt_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ConsiderationId** has a FOREIGNKEY relationship with the [Cmpn Party Asgnt Consideration DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-cmpnpartyasgntconsiderationdmo-dmo.md) `Id` field.
- **CampaignCohortId** has a FOREIGNKEY relationship with the [Campaign Cohort DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigncohortdmo-dmo.md) `Id` field.


## Fields

- [ArbiterJobRunIdentifier](#arbiterjobrunidentifier)
- [AssignedDateTime](#assigneddatetime)
- [CampaignCohortId](#campaigncohortid)
- [CampaignCycle](#campaigncycle)
- [CampaignIdentifier](#campaignidentifier)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CmpnOptimizationFlowIdentifier](#cmpnoptimizationflowidentifier)
- [CmpnOptimizationPlanIdentifier](#cmpnoptimizationplanidentifier)
- [ConsiderationId](#considerationid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [MessageIndex](#messageindex)
- [PartyIdentifier](#partyidentifier)
- [PartyType](#partytype)
- [UnifiedIndividualIdentifier](#unifiedindividualidentifier)

### ArbiterJobRunIdentifier

- **Field API Name:** `ArbiterJobRunIdentifier__c`
- **Data Type:** TEXT
- **Description:** The arbiter run that created this record.

### AssignedDateTime

- **Field API Name:** `AssignedDateTime__c`
- **Data Type:** DATETIME
- **Description:** When this assignment record was created.

### CampaignCohortId

- **Field API Name:** `CampaignCohortId__c`
- **Data Type:** TEXT
- **Description:** Raw identifier of the cohort the user belonged to at assignment time; resolved to CampaignCohortDmo via the generated foreign key.

### CampaignCycle

- **Field API Name:** `CampaignCycle__c`
- **Data Type:** DOUBLE
- **Description:** Cycle number identifying an iteration of the campaign. Not approved or required for use. Retained on this DMO solely for compatibility with orgs that deployed earlier MES data kit versions and have a persisted CampaignCycle interface-field binding; removing it causes DLO-to-DMO mapping saves to fail.

### CampaignIdentifier

- **Field API Name:** `CampaignIdentifier__c`
- **Data Type:** TEXT
- **Description:** Marketing Cloud campaign identifier.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CmpnOptimizationFlowIdentifier

- **Field API Name:** `CmpnOptimizationFlowIdentifier__c`
- **Data Type:** TEXT
- **Description:** Identifies the optimization flow for the campaign step assigned to a customer. Used with Campaign Identifier to trigger only that step's dedicated flow.

### CmpnOptimizationPlanIdentifier

- **Field API Name:** `CmpnOptimizationPlanIdentifier__c`
- **Data Type:** TEXT
- **Description:** MES campaign assigned.

### ConsiderationId

- **Field API Name:** `ConsiderationId__c`
- **Data Type:** TEXT
- **Description:** Raw identifier of the consideration record backing this assignment; resolved to CmpnPartyAsgntConsiderationDmo via the generated foreign key.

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
- **Description:** Unique identifier for this assignment record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MessageIndex

- **Field API Name:** `MessageIndex__c`
- **Data Type:** DOUBLE
- **Description:** Position of the message in the campaign journey. Not approved or required for use. Retained on this DMO solely for compatibility with orgs that deployed earlier MES data kit versions and have a persisted MessageIndex interface-field binding; removing it causes DLO-to-DMO mapping saves to fail.

### PartyIdentifier

- **Field API Name:** `PartyIdentifier__c`
- **Data Type:** TEXT
- **Description:** The assigned individual associated with this assignment.

### PartyType

- **Field API Name:** `PartyType__c`
- **Data Type:** TEXT
- **Description:** Type identifier for the party field. Ex- Individual, Account (possible future use case).

### UnifiedIndividualIdentifier

- **Field API Name:** `UnifiedIndividualIdentifier__c`
- **Data Type:** TEXT
- **Description:** Unified profile identifier. Text, not FK - no OOTB Unified Individual DMO.
