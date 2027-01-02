---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec2dbee10109f75f6e4826b290ff70902ba37cc64da7b19a120f8fe1d58eb02d
title: Budget DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-budgetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-budgetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a16eaa4cb0a0fe4cd8d2437f8e65ff1568fc826546014c2ef1f1132546a082de
products:
  - Data 360
---
# Budget DMO

## Object Properties

**Object API Name:** `ssot__Budget__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProgramId** has a FOREIGNKEY relationship with the [Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ParentBudgetId** has a FOREIGNKEY relationship with the [Budget DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-budgetdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsSubmitted](#issubmitted)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [KQ_ParentBudgetId](#kq_parentbudgetid)
- [KQ_ProgramId](#kq_programid)
- [Name](#name)
- [ParentBudgetId](#parentbudgetid)
- [PeriodEndDate](#periodenddate)
- [PeriodName](#periodname)
- [PeriodStartDate](#periodstartdate)
- [ProgramId](#programid)
- [Quantity](#quantity)
- [TotalBudgetAmount](#totalbudgetamount)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The account associated to the budget.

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the budget and its related business process.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Budget record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsSubmitted

- **Field API Name:** `ssot__IsSubmitted__c`
- **Data Type:** TEXT
- **Description:** The associated retail account that the assortment was assigned to.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentBudgetId

- **Field API Name:** `KQ_ParentBudgetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentBudgetId

### KQ_ProgramId

- **Field API Name:** `KQ_ProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the budget.

### ParentBudgetId

- **Field API Name:** `ssot__ParentBudgetId__c`
- **Data Type:** TEXT
- **Description:** Id of the associated parent budget.

### PeriodEndDate

- **Field API Name:** `ssot__PeriodEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end of the date range for which the budget applies.

### PeriodName

- **Field API Name:** `ssot__PeriodName__c`
- **Data Type:** TEXT
- **Description:** The name of the time period to which the budget applies.

### PeriodStartDate

- **Field API Name:** `ssot__PeriodStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The beginning of the date range for which the budget applies.

### ProgramId

- **Field API Name:** `ssot__ProgramId__c`
- **Data Type:** TEXT
- **Description:** The program associated with the budget.

### Quantity

- **Field API Name:** `ssot__Quantity__c`
- **Data Type:** DOUBLE
- **Description:** The quantity used to track a budget for non-currency projects.

### TotalBudgetAmount

- **Field API Name:** `ssot__TotalBudgetAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total amount of funds for a budget shown in currency format.
