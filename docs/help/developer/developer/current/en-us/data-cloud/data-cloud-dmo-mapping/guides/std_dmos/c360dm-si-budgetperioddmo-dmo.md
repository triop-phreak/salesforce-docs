---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4a6941b347fdadc8a295a9cee24ebea586a94df69468bfdeb4d19dea052193c
title: Budget Period DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-budgetperioddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-budgetperioddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7e374e4bd5012eff3f79b542047b633bf5559913677603bee105f1f0f95cb45
products:
  - Data 360
---
# Budget Period DMO

## Object Properties

**Object API Name:** `ssot__BudgetPeriod__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BudgetId** has a FOREIGNKEY relationship with the [Budget DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-budgetdmo-dmo.md) `Id` field.


## Fields

- [BudgetId](#budgetid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsSubmitted](#issubmitted)
- [KQ_BudgetId](#kq_budgetid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [PeriodEndDate](#periodenddate)
- [PeriodStartDate](#periodstartdate)
- [SequenceNumber](#sequencenumber)

### BudgetId

- **Field API Name:** `ssot__BudgetId__c`
- **Data Type:** TEXT
- **Description:** The parent budget that's associated with the budget period.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this BudgetPeriod record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsSubmitted

- **Field API Name:** `ssot__IsSubmitted__c`
- **Data Type:** TEXT
- **Description:** Whether the budget was submitted.

### KQ_BudgetId

- **Field API Name:** `KQ_BudgetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BudgetId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the budget period.

### PeriodEndDate

- **Field API Name:** `ssot__PeriodEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the budget period ends.

### PeriodStartDate

- **Field API Name:** `ssot__PeriodStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date if the budget period.

### SequenceNumber

- **Field API Name:** `ssot__SequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The order in which the budget period is shown.
