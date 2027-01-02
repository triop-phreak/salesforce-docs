---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fadac5f46ec38d2f772eceb0ea90aa1d5e8e5abe1e8b8bf995a850aa1f55a7e
title: Care Program Goal DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careprogramgoaldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramgoaldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb31f927e3b57e88b17cb6dc5880a05b4ee4c2b1bcf41b6dd4ab76588b175b33
products:
  - Data 360
---
# Care Program Goal DMO

## Object Properties

**Object API Name:** `ssot__CareProgramGoal__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CareProgramId** has a FOREIGNKEY relationship with the [Care Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramdmo-dmo.md) `Id` field.


## Fields

- [CareProgramGoalPriority](#careprogramgoalpriority)
- [CareProgramGoalStatus](#careprogramgoalstatus)
- [CareProgramId](#careprogramid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompletionDate](#completiondate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DueDate](#duedate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CareProgramId](#kq_careprogramid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ProgressPercentage](#progresspercentage)
- [SequenceNumber](#sequencenumber)
- [StartDate](#startdate)
- [Type](#type)

### CareProgramGoalPriority

- **Field API Name:** `ssot__CareProgramGoalPriority__c`
- **Data Type:** TEXT
- **Description:** The priority of the care program goal.

### CareProgramGoalStatus

- **Field API Name:** `ssot__CareProgramGoalStatus__c`
- **Data Type:** TEXT
- **Description:** The status of a care program goal.

### CareProgramId

- **Field API Name:** `ssot__CareProgramId__c`
- **Data Type:** TEXT
- **Description:** The care program associated with a corresponding Goal.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompletionDate

- **Field API Name:** `ssot__CompletionDate__c`
- **Data Type:** DATEONLY
- **Description:** The completion date of a care program goal.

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
- **Description:** A detailed description of the care program goal.

### DueDate

- **Field API Name:** `ssot__DueDate__c`
- **Data Type:** DATEONLY
- **Description:** The due date for a care program goal.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CareProgramGoal record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CareProgramId

- **Field API Name:** `KQ_CareProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareProgramId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Goal.

### ProgressPercentage

- **Field API Name:** `ssot__ProgressPercentage__c`
- **Data Type:** DOUBLE
- **Description:** The percentage completion of the care program goal.

### SequenceNumber

- **Field API Name:** `ssot__SequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The order or sequence of the care program goal relative to other care program goals.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date for a care program goal.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of care program goal. For example, Primary, Secondary, Exploratory.
