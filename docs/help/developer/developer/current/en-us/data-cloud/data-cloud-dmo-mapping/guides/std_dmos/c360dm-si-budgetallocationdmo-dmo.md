---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b382aaa4785c46e6cbd00a387760587a110d8c92725c28a43f0ab1dabfea1d9
title: Budget Allocation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-budgetallocationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-budgetallocationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5a233d62bc305050bea70d2687ef1e12d63f34caf46ca22a961f9916217c214
products:
  - Data 360
---
# Budget Allocation DMO

## Object Properties

**Object API Name:** `ssot__BudgetAllocation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BudgetId** has a FOREIGNKEY relationship with the [Budget DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-budgetdmo-dmo.md) `Id` field.
- **BudgetCategoryValueId** has a FOREIGNKEY relationship with the [Budget Category Value DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-budgetcategoryvaluedmo-dmo.md) `Id` field.
- **FundingDisbursementId** has a FOREIGNKEY relationship with the [Funding Award Disbursement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fundingawarddisbursementdmo-dmo.md) `Id` field.


## Fields

- [Amount](#amount)
- [BudgetCategoryValueId](#budgetcategoryvalueid)
- [BudgetId](#budgetid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FundingDisbursementId](#fundingdisbursementid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BudgetCategoryValueId](#kq_budgetcategoryvalueid)
- [KQ_BudgetId](#kq_budgetid)
- [KQ_FundingDisbursementId](#kq_fundingdisbursementid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [Quantity](#quantity)
- [Status](#status)

### Amount

- **Field API Name:** `ssot__Amount__c`
- **Data Type:** DOUBLE
- **Description:** The total amount of allocated funds.

### BudgetCategoryValueId

- **Field API Name:** `ssot__BudgetCategoryValueId__c`
- **Data Type:** TEXT
- **Description:** The budget category value that's asociated with the grants allocation.

### BudgetId

- **Field API Name:** `ssot__BudgetId__c`
- **Data Type:** TEXT
- **Description:** The budget that this allocation is related to.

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

### FundingDisbursementId

- **Field API Name:** `ssot__FundingDisbursementId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this BudgetAllocation record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BudgetCategoryValueId

- **Field API Name:** `KQ_BudgetCategoryValueId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BudgetCategoryValueId

### KQ_BudgetId

- **Field API Name:** `KQ_BudgetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BudgetId

### KQ_FundingDisbursementId

- **Field API Name:** `KQ_FundingDisbursementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FundingDisbursementId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** A descriptive name for the allocation.

### Quantity

- **Field API Name:** `ssot__Quantity__c`
- **Data Type:** DOUBLE
- **Description:** The total quantity amount allocated for non-currency projects.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the budget allocation.
