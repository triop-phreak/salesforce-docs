---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f04221b3a037e5694e356705a654f8893b66ee300f28fd06138277f8cb863f5b
title: Volunteer Initiative DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-volunteerinitiativedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-volunteerinitiativedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7a42242e175a04842b731bf61875389718d664db99a4618a7995ca01065b725
products:
  - Data 360
---
# Volunteer Initiative DMO

Represents all volunteer activities within a single volunteering initiative.
Eg: Community cleanup

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `VolunteerInitiative_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AttendanceRate](#attendancerate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDate](#enddate)
- [FilledAssignmentCount](#filledassignmentcount)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsPublished](#ispublished)
- [KQ_Id](#kq_id)
- [OpenAssignmentCount](#openassignmentcount)
- [ParentVolunteerInitiativeId](#parentvolunteerinitiativeid)
- [StartDate](#startdate)
- [Status](#status)
- [TotalActiveVolunteerCount](#totalactivevolunteercount)
- [TotalAssignmentCount](#totalassignmentcount)
- [TotalVolunteerHours](#totalvolunteerhours)
- [VolunteerInitiativeName](#volunteerinitiativename)

### AttendanceRate

- **Field API Name:** `AttendanceRate__c`
- **Data Type:** PERCENT
- **Description:** Plain number percentage value representing the attendance rate.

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

### FilledAssignmentCount

- **Field API Name:** `FilledAssignmentCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of filled assignments for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsPublished

- **Field API Name:** `IsPublished__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is published (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### OpenAssignmentCount

- **Field API Name:** `OpenAssignmentCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of open assignments for this record.

### ParentVolunteerInitiativeId

- **Field API Name:** `ParentVolunteerInitiativeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** Date and time when the record or activity began.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of this record.

### TotalActiveVolunteerCount

- **Field API Name:** `TotalActiveVolunteerCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of total active volunteers for this record.

### TotalAssignmentCount

- **Field API Name:** `TotalAssignmentCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of total assignments for this record.

### TotalVolunteerHours

- **Field API Name:** `TotalVolunteerHours__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total volunteer hours. Do not include currency symbols or commas.

### VolunteerInitiativeName

- **Field API Name:** `VolunteerInitiativeName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the volunteer initiative name.
