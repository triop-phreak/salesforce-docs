---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78a91eb9bcc9bd3b228e4d9cb56a7dee1586a3c30adff6432fee546fa691c3b0
title: Mng Event Budget DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-managedeventbudgetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventbudgetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1bcb068428abe31a24fda81e922779645927cc01a248b41f41f34a2a7e55870e
products:
  - Data 360
---
# Mng Event Budget DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `MngEventBudget_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **MngEventId** has a FOREIGNKEY relationship with the [Managed Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventdmo-dmo.md) `Id` field.
- **BudgetId** has a FOREIGNKEY relationship with the [Budget DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-budgetdmo-dmo.md) `Id` field.


## Fields

- [AllocatedAmount](#allocatedamount)
- [BudgetId](#budgetid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BudgetId](#kq_budgetid)
- [KQ_Id](#kq_id)
- [KQ_MngEventId](#kq_mngeventid)
- [MngEventId](#mngeventid)
- [TotalActualExpenseAmount](#totalactualexpenseamount)
- [TotalEstimatedExpenseAmount](#totalestimatedexpenseamount)

### AllocatedAmount

- **Field API Name:** `AllocatedAmount__c`
- **Data Type:** CURRENCY
- **Description:** The amount that's allocated from the budget for the managed event

### BudgetId

- **Field API Name:** `BudgetId__c`
- **Data Type:** TEXT
- **Description:** The budget from which the associated managed event's expenses are met.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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
- **Description:** The ID of the managed event budget.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BudgetId

- **Field API Name:** `KQ_BudgetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BudgetId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MngEventId

- **Field API Name:** `KQ_MngEventId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MngEventId

### MngEventId

- **Field API Name:** `MngEventId__c`
- **Data Type:** TEXT
- **Description:** The managed event associated with the budget.

### TotalActualExpenseAmount

- **Field API Name:** `TotalActualExpenseAmount__c`
- **Data Type:** CURRENCY
- **Description:** The total amount that's spent from the budget for the managed event.

### TotalEstimatedExpenseAmount

- **Field API Name:** `TotalEstimatedExpenseAmount__c`
- **Data Type:** CURRENCY
- **Description:** The total amount that's estimated to be spent from the budget for the managed event.
