---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1223ea7c6f9110e4992d412cb7a5996445a1c620f1530d75c84c71683ee943ab
title: Job Position Shift DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-jobpositionshiftdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-jobpositionshiftdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0d296a135072f57324afe181d1c9f9183ed8590b77a47ef633c1e096de9384a
products:
  - Data 360
---
# Job Position Shift DMO

Represents a specific work shift associated with a job position or one of its related recurrence schedules
Eg: Morning shift of Activity Co-ordinator job position

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `JobPositionShift_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **JobPositionId** has a FOREIGNKEY relationship with the [Job Position DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-jobpositiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDate](#enddate)
- [EndTime](#endtime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [JobPositionId](#jobpositionid)
- [KQ_Id](#kq_id)
- [KQ_JobPositionId](#kq_jobpositionid)
- [MaximumAttendeesCount](#maximumattendeescount)
- [PositionAssignmentCount](#positionassignmentcount)
- [RemainingCapacity](#remainingcapacity)
- [StartDate](#startdate)
- [StartTime](#starttime)
- [Status](#status)
- [TimeZone](#timezone)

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
- **Description:** Description of this record.

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** Date and time when the record or activity ended.

### EndTime

- **Field API Name:** `EndTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the end time.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### JobPositionId

- **Field API Name:** `JobPositionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_JobPositionId

- **Field API Name:** `KQ_JobPositionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for JobPositionId

### MaximumAttendeesCount

- **Field API Name:** `MaximumAttendeesCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of maximum attendeeses for this record.

### PositionAssignmentCount

- **Field API Name:** `PositionAssignmentCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of position assignments for this record.

### RemainingCapacity

- **Field API Name:** `RemainingCapacity__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the remaining capacity. Do not include currency symbols or commas.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** Date and time when the record or activity began.

### StartTime

- **Field API Name:** `StartTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the start time.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of this record.

### TimeZone

- **Field API Name:** `TimeZone__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the time zone.
