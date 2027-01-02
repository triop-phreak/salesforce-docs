---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1631d5a2b75f78d9997c95ccabc4ccf249900da3d46d2dc20c52b1646e65ea4
title: Sustainability Task DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-sustainabilitytaskdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-sustainabilitytaskdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22758829ab7261946198a7510ea0b0c562461c1df21a1480f675719786543eae
products:
  - Data 360
---
# Sustainability Task DMO

Represents the tasks that the sustainability stakeholder performs for a sustainability task group.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SustainabilityTask_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SustainabilityTaskGroupId** has a FOREIGNKEY relationship with the [Sustainability Task Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-sustainabilitytaskgroupdmo-dmo.md) `Id` field.
- **TaskId** has a FOREIGNKEY relationship with the [Task DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taskdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_SustainabilityTaskGroupId](#kq_sustainabilitytaskgroupid)
- [KQ_TaskId](#kq_taskid)
- [SustainabilityTaskGroupId](#sustainabilitytaskgroupid)
- [SustainabilityTaskName](#sustainabilitytaskname)
- [TaskId](#taskid)
- [TaskStatus](#taskstatus)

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
- **Description:** The unique identifier of the sustainability task record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SustainabilityTaskGroupId

- **Field API Name:** `KQ_SustainabilityTaskGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SustainabilityTaskGroupId

### KQ_TaskId

- **Field API Name:** `KQ_TaskId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TaskId

### SustainabilityTaskGroupId

- **Field API Name:** `SustainabilityTaskGroupId__c`
- **Data Type:** TEXT
- **Description:** The sustainability task group that the sustainability task belongs to.

### SustainabilityTaskName

- **Field API Name:** `SustainabilityTaskName__c`
- **Data Type:** TEXT
- **Description:** The name of the sustainability task record.

### TaskId

- **Field API Name:** `TaskId__c`
- **Data Type:** TEXT
- **Description:** The task related to the sustainability task.

### TaskStatus

- **Field API Name:** `TaskStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the task related to the sustainability task.
