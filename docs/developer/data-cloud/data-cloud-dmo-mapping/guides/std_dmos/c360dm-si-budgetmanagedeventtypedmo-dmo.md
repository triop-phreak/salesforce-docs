---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbbc311045bbd97d956dfce5c48dd701e5853216e99216e9993e3cf8fdb4bf10
title: Budget Mng Event Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-budgetmanagedeventtypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-budgetmanagedeventtypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2c9205adeb42fa3f6aaab64320a7b437151ae421a9b098cc245543ac67df320
products:
  - Data 360
---
# Budget Mng Event Type DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `BudgetMngEventType_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BudgetId** has a FOREIGNKEY relationship with the [Budget DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-budgetdmo-dmo.md) `Id` field.
- **ManagedEventTypeId** has a FOREIGNKEY relationship with the [Managed Event Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventtypedmo-dmo.md) `Id` field.


## Fields

- [BudgetId](#budgetid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BudgetId](#kq_budgetid)
- [KQ_Id](#kq_id)
- [KQ_ManagedEventTypeId](#kq_managedeventtypeid)
- [ManagedEventTypeId](#managedeventtypeid)

### BudgetId

- **Field API Name:** `BudgetId__c`
- **Data Type:** TEXT
- **Description:** Specifies the financial allocation or limit associated with the parent managed event type.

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
- **Description:** Id of the DMO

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

### KQ_ManagedEventTypeId

- **Field API Name:** `KQ_ManagedEventTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ManagedEventTypeId

### ManagedEventTypeId

- **Field API Name:** `ManagedEventTypeId__c`
- **Data Type:** TEXT
- **Description:** The type of event for which budget applicability or allocation is defined.
