---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b6167f41d3aa89b93ffe6e4d52a7fddc7caa23bbde33257bf87df60fb2ddb51
title: Sustainability Task Group DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-sustainabilitytaskgroupdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-sustainabilitytaskgroupdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 806a4593f0bc05e40c6924e0bf8941d397a1cfd3742c045304d330876986e291
products:
  - Data 360
---
# Sustainability Task Group DMO

Represents a group of sustainability tasks.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SustainabilityTaskGroup_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LocationTxt](#locationtxt)
- [PeriodEndDate](#periodenddate)
- [PeriodStartDate](#periodstartdate)
- [Status](#status)
- [SustainabilityTaskGroupName](#sustainabilitytaskgroupname)
- [TaskDueDate](#taskduedate)
- [Type](#type)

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

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** A description of the sustainability task group.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the sustainability task group record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LocationTxt

- **Field API Name:** `LocationTxt__c`
- **Data Type:** TEXT
- **Description:** The location of the sustainability tasks in the task group. The location can be a city, county, state, province, country, or region.

### PeriodEndDate

- **Field API Name:** `PeriodEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the data collection, report review, or other sustainability activities that the task group tracks.

### PeriodStartDate

- **Field API Name:** `PeriodStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the data collection, report review, or other sustainability activities that the task group tracks.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of the sustainability task group.

### SustainabilityTaskGroupName

- **Field API Name:** `SustainabilityTaskGroupName__c`
- **Data Type:** TEXT
- **Description:** The name of the sustainability task group record.

### TaskDueDate

- **Field API Name:** `TaskDueDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the stakeholder must complete the sustainability tasks.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The type of sustainability task group.
