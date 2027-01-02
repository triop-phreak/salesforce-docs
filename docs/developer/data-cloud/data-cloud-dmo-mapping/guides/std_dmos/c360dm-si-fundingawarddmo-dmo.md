---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af272efa4e902b41379d806c786bb30308817a84e9078c42b6503b3d6d8e2c0e
title: Funding Award DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-fundingawarddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fundingawarddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb854dc61128212795a459816fe6be9c4ece247ca0e9e4f8a5072c112303e4f8
products:
  - Data 360
---
# Funding Award DMO

## Object Properties

**Object API Name:** `ssot__FundingAward__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FundingOpportunityId** has a FOREIGNKEY relationship with the [Funding Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fundingopportunitydmo-dmo.md) `Id` field.
- **AwardeeId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **AccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **ContractId** has a FOREIGNKEY relationship with the [Contract DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contractdmo-dmo.md) `Id` field.
- **BudgetId** has a FOREIGNKEY relationship with the [Budget DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-budgetdmo-dmo.md) `Id` field.
- **ProgramId** has a FOREIGNKEY relationship with the [Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programdmo-dmo.md) `Id` field.
- **ParentFundingAwardId** has a FOREIGNKEY relationship with the [Funding Award DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fundingawarddmo-dmo.md) `Id` field.


## Fields

- [AccountContactId](#accountcontactid)
- [AwardeeId](#awardeeid)
- [AwardNumber](#awardnumber)
- [BudgetId](#budgetid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContractId](#contractid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DecisionDateTime](#decisiondatetime)
- [EndDateTime](#enddatetime)
- [FundingApplicationId](#fundingapplicationid)
- [FundingAwardStatus](#fundingawardstatus)
- [FundingOpportunityId](#fundingopportunityid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountContactId](#kq_accountcontactid)
- [KQ_AwardeeId](#kq_awardeeid)
- [KQ_BudgetId](#kq_budgetid)
- [KQ_ContractId](#kq_contractid)
- [KQ_FundingOpportunityId](#kq_fundingopportunityid)
- [KQ_Id](#kq_id)
- [KQ_ParentFundingAwardId](#kq_parentfundingawardid)
- [KQ_ProgramId](#kq_programid)
- [Name](#name)
- [ParentFundingAwardId](#parentfundingawardid)
- [ProgramId](#programid)
- [StartDateTime](#startdatetime)
- [TotalAwardAmount](#totalawardamount)

### AccountContactId

- **Field API Name:** `ssot__AccountContactId__c`
- **Data Type:** TEXT
- **Description:** The individual receiving the funding award.

### AwardeeId

- **Field API Name:** `ssot__AwardeeId__c`
- **Data Type:** TEXT
- **Description:** The entity related to the funding award. The account can be an organization or individual that receives the funding.

### AwardNumber

- **Field API Name:** `ssot__AwardNumber__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the funding award in the customer's org.

### BudgetId

- **Field API Name:** `ssot__BudgetId__c`
- **Data Type:** TEXT
- **Description:** The budget that's used to track the use of the award funding.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContractId

- **Field API Name:** `ssot__ContractId__c`
- **Data Type:** TEXT
- **Description:** The contract associated with the funding award.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DecisionDateTime

- **Field API Name:** `ssot__DecisionDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the decision about the funding award.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the contract related to the award ends.

### FundingApplicationId

- **Field API Name:** `ssot__FundingApplicationId__c`
- **Data Type:** TEXT
- **Description:** The individual application that's related to the award.

### FundingAwardStatus

- **Field API Name:** `ssot__FundingAwardStatus__c`
- **Data Type:** TEXT
- **Description:** The current status of the award.

### FundingOpportunityId

- **Field API Name:** `ssot__FundingOpportunityId__c`
- **Data Type:** TEXT
- **Description:** The funding opportunity that's associated with the award.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this FundingAward record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountContactId

- **Field API Name:** `KQ_AccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountContactId

### KQ_AwardeeId

- **Field API Name:** `KQ_AwardeeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AwardeeId

### KQ_BudgetId

- **Field API Name:** `KQ_BudgetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BudgetId

### KQ_ContractId

- **Field API Name:** `KQ_ContractId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContractId

### KQ_FundingOpportunityId

- **Field API Name:** `KQ_FundingOpportunityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FundingOpportunityId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentFundingAwardId

- **Field API Name:** `KQ_ParentFundingAwardId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentFundingAwardId

### KQ_ProgramId

- **Field API Name:** `KQ_ProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the funding award.

### ParentFundingAwardId

- **Field API Name:** `ssot__ParentFundingAwardId__c`
- **Data Type:** TEXT
- **Description:** The parent funding award for this award.

### ProgramId

- **Field API Name:** `ssot__ProgramId__c`
- **Data Type:** TEXT
- **Description:** The program associated with the funding award.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the contract related to the award begins.

### TotalAwardAmount

- **Field API Name:** `ssot__TotalAwardAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total award amount.
