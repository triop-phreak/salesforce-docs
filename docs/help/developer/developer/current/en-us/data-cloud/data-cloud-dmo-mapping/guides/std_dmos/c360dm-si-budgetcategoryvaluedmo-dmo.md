---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bf5be3fae233cf4629686071dfdf8be458d0b67c0e26cbbd74ed01704d836eb
title: Budget Category Value DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-budgetcategoryvaluedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-budgetcategoryvaluedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b48d9906641f936680e515dc99a8b288316e0bf21f636068053ccc81390b58fa
products:
  - Data 360
---
# Budget Category Value DMO

## Object Properties

**Object API Name:** `ssot__BudgetCategoryValue__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BudgetPeriodId** has a FOREIGNKEY relationship with the [Budget Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-budgetperioddmo-dmo.md) `Id` field.
- **BudgetCategoryId** has a FOREIGNKEY relationship with the [Budget Category DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-budgetcategorydmo-dmo.md) `Id` field.


## Fields

- [ActualAmount](#actualamount)
- [ActualQuantity](#actualquantity)
- [BudgetCategoryId](#budgetcategoryid)
- [BudgetPeriodId](#budgetperiodid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Comments](#comments)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BudgetCategoryId](#kq_budgetcategoryid)
- [KQ_BudgetPeriodId](#kq_budgetperiodid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [PlannedAmount](#plannedamount)
- [PlannedQuantity](#plannedquantity)
- [VarianceAmount](#varianceamount)
- [VarianceQuantity](#variancequantity)

### ActualAmount

- **Field API Name:** `ssot__ActualAmount__c`
- **Data Type:** DOUBLE
- **Description:** The actual amount of the budget that was used.

### ActualQuantity

- **Field API Name:** `ssot__ActualQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The actual quantity of the budget that was used.

### BudgetCategoryId

- **Field API Name:** `ssot__BudgetCategoryId__c`
- **Data Type:** TEXT
- **Description:** The ID that's associated with this budget category value.

### BudgetPeriodId

- **Field API Name:** `ssot__BudgetPeriodId__c`
- **Data Type:** TEXT
- **Description:** The budget period that's associated with the budget category value.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Comments

- **Field API Name:** `ssot__Comments__c`
- **Data Type:** TEXT
- **Description:** The comments about how the budget was used.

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
- **Description:** Required. A unique, system-generated identifier for this BudgetCategoryValue record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BudgetCategoryId

- **Field API Name:** `KQ_BudgetCategoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BudgetCategoryId

### KQ_BudgetPeriodId

- **Field API Name:** `KQ_BudgetPeriodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BudgetPeriodId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name for the values of this budget category.

### PlannedAmount

- **Field API Name:** `ssot__PlannedAmount__c`
- **Data Type:** DOUBLE
- **Description:** The planned amount for the budget.

### PlannedQuantity

- **Field API Name:** `ssot__PlannedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The planned quantity for the budget. Used when establishing budgets for non-currency projects.

### VarianceAmount

- **Field API Name:** `ssot__VarianceAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount over or under the planned budget that was used.

### VarianceQuantity

- **Field API Name:** `ssot__VarianceQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The quantity over or under the planned budget that was used.
