---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fe24e31e4c156a1781836e03f2ee857f5b556691931c759e641c30c3a90d068
title: Funding Opportunity DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-fundingopportunitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fundingopportunitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ff21f5d0c15af041b31d3af7ba98654c0357e9894a3b2ad302bafb3059a0e2a
products:
  - Data 360
---
# Funding Opportunity DMO

## Object Properties

**Object API Name:** `ssot__FundingOpportunity__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProgramId** has a FOREIGNKEY relationship with the [Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programdmo-dmo.md) `Id` field.
- **BudgetTemplateId** has a FOREIGNKEY relationship with the [Budget DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-budgetdmo-dmo.md) `Id` field.
- **ApplicationTimelineId** has a FOREIGNKEY relationship with the [Application Timeline DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationtimelinedmo-dmo.md) `Id` field.
- **ParentFundingOpportunityId** has a FOREIGNKEY relationship with the [Funding Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fundingopportunitydmo-dmo.md) `Id` field.


## Fields

- [ApplicationTimelineId](#applicationtimelineid)
- [BudgetTemplateId](#budgettemplateid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDateTime](#enddatetime)
- [FundingOpportunityStatus](#fundingopportunitystatus)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ApplicationTimelineId](#kq_applicationtimelineid)
- [KQ_BudgetTemplateId](#kq_budgettemplateid)
- [KQ_Id](#kq_id)
- [KQ_ParentFundingOpportunityId](#kq_parentfundingopportunityid)
- [KQ_ProgramId](#kq_programid)
- [MaximumFundingAmount](#maximumfundingamount)
- [MinimumFundingAmount](#minimumfundingamount)
- [Name](#name)
- [ParentFundingOpportunityId](#parentfundingopportunityid)
- [ProgramId](#programid)
- [StartDateTime](#startdatetime)

### ApplicationTimelineId

- **Field API Name:** `ssot__ApplicationTimelineId__c`
- **Data Type:** TEXT
- **Description:** The application timeline associated with the opportunity that describes the milestones in the application process.

### BudgetTemplateId

- **Field API Name:** `ssot__BudgetTemplateId__c`
- **Data Type:** TEXT
- **Description:** The budget that's used as a template by the applicants when they apply for the funding opportunity.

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

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the acceptance of funding opportunity applications ended.

### FundingOpportunityStatus

- **Field API Name:** `ssot__FundingOpportunityStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the funding opportunity.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this FundingOpportunity record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ApplicationTimelineId

- **Field API Name:** `KQ_ApplicationTimelineId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApplicationTimelineId

### KQ_BudgetTemplateId

- **Field API Name:** `KQ_BudgetTemplateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BudgetTemplateId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentFundingOpportunityId

- **Field API Name:** `KQ_ParentFundingOpportunityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentFundingOpportunityId

### KQ_ProgramId

- **Field API Name:** `KQ_ProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramId

### MaximumFundingAmount

- **Field API Name:** `ssot__MaximumFundingAmount__c`
- **Data Type:** DOUBLE
- **Description:** The maximum fund amount that's awarded.

### MinimumFundingAmount

- **Field API Name:** `ssot__MinimumFundingAmount__c`
- **Data Type:** DOUBLE
- **Description:** The minimum fund amount that's awarded.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the funding opportunity.

### ParentFundingOpportunityId

- **Field API Name:** `ssot__ParentFundingOpportunityId__c`
- **Data Type:** TEXT
- **Description:** The associated parent funding opportunity.

### ProgramId

- **Field API Name:** `ssot__ProgramId__c`
- **Data Type:** TEXT
- **Description:** The program associated with the funding opportunity.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the acceptance of funding opportunity applications started.
