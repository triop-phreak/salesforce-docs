---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b47e7a80f717ce74f64214e3a01c93538488046792e85e90c51d22383b1920cd
title: Generated Operation Plan Execution DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-generatedoperationplanexecutiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-generatedoperationplanexecutiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c9ddc003a6ab8d877b60e36e7b37c97d2301ad51b35f9ed36e0b3300a6b99fe
products:
  - Data 360
---
# Generated Operation Plan Execution DMO

## Object Properties

**Object API Name:** `ssot__GeneratedOperationPlanExecution__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **GeneratedOperationPlanId** has a FOREIGNKEY relationship with the [Generated Operation Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-generatedoperationplandmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GeneratedOperationPlanId](#generatedoperationplanid)
- [GeneratedOpPlanExecutionStatus](#generatedopplanexecutionstatus)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_GeneratedOperationPlanId](#kq_generatedoperationplanid)
- [KQ_Id](#kq_id)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### GeneratedOperationPlanId

- **Field API Name:** `ssot__GeneratedOperationPlanId__c`
- **Data Type:** TEXT
- **Description:** Reference to the parent operation plan.

### GeneratedOpPlanExecutionStatus

- **Field API Name:** `ssot__GeneratedOpPlanExecutionStatus__c`
- **Data Type:** TEXT
- **Description:** The execution status of generated operation plan. For example, In Progress, Complete.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this GeneratedOperationPlanExecution record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_GeneratedOperationPlanId

- **Field API Name:** `KQ_GeneratedOperationPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GeneratedOperationPlanId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
