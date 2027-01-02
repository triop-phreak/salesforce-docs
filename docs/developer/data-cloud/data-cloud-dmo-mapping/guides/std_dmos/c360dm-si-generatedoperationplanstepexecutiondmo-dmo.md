---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0c2b15f6bf27d9dfc0bfe53ac86da4cc145d071d55ebd84906c9f44e9147890
title: Generated Operation Plan Step Execution DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-generatedoperationplanstepexecutiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-generatedoperationplanstepexecutiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93f4bd57679ba3cca37b00492db7b70cd0446ed18fe51865ef534a36faefd779
products:
  - Data 360
---
# Generated Operation Plan Step Execution DMO

## Object Properties

**Object API Name:** `ssot__GeneratedOperationPlanStepExecution__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **GeneratedOperationPlanStepId** has a FOREIGNKEY relationship with the [Generated Operation Plan Step DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-generatedoperationplanstepdmo-dmo.md) `Id` field.
- **GeneratedOperationPlanExecutionId** has a FOREIGNKEY relationship with the [Generated Operation Plan Execution DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-generatedoperationplanexecutiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GeneratedOperationPlanExecutionId](#generatedoperationplanexecutionid)
- [GeneratedOperationPlanStepId](#generatedoperationplanstepid)
- [GeneratedOpPlanStepExecutionStatus](#generatedopplanstepexecutionstatus)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_GeneratedOperationPlanExecutionId](#kq_generatedoperationplanexecutionid)
- [KQ_GeneratedOperationPlanStepId](#kq_generatedoperationplanstepid)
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

### GeneratedOperationPlanExecutionId

- **Field API Name:** `ssot__GeneratedOperationPlanExecutionId__c`
- **Data Type:** TEXT
- **Description:** Reference to the parent operation plan execution.

### GeneratedOperationPlanStepId

- **Field API Name:** `ssot__GeneratedOperationPlanStepId__c`
- **Data Type:** TEXT
- **Description:** Reference to the operation plan step.

### GeneratedOpPlanStepExecutionStatus

- **Field API Name:** `ssot__GeneratedOpPlanStepExecutionStatus__c`
- **Data Type:** TEXT
- **Description:** The execution status of generated operation step plan. For example, In Progress, Complete.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this GeneratedOperationPlanStepExecution record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_GeneratedOperationPlanExecutionId

- **Field API Name:** `KQ_GeneratedOperationPlanExecutionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GeneratedOperationPlanExecutionId

### KQ_GeneratedOperationPlanStepId

- **Field API Name:** `KQ_GeneratedOperationPlanStepId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GeneratedOperationPlanStepId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
