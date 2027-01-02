---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e4e44d667c819fce216c8f4c4ca03f042c6efe78fc3ac6872e79be888ed47bc
title: Service Schd Rqst Rsrc Assignment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-serviceschdrqstrsrcassignmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceschdrqstrsrcassignmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2153205b34724088c229b32cb27b8da25f569b04b60fb76a14caf8dc631df77a
products:
  - Data 360
---
# Service Schd Rqst Rsrc Assignment DMO

Represents the association with resources impacted by the schedule request for an appointment

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ServiceSchdRqstRsrcAssignment_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ServiceScheduleRqstApptId** has a FOREIGNKEY relationship with the [Service Schedule Rqst Appointment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceschedulerqstappointmentdmo-dmo.md) `Id` field.
- **WorkResourceId** has a FOREIGNKEY relationship with the [Work Resource DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workresourcedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EstimatedTravelDistanceFrom](#estimatedtraveldistancefrom)
- [EstimatedTravelDistanceTo](#estimatedtraveldistanceto)
- [EstimatedTravelTimeFromMinutes](#estimatedtraveltimefromminutes)
- [EstimatedTravelTimeToMinutes](#estimatedtraveltimetominutes)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsTravelFromHomebase](#istravelfromhomebase)
- [IsTravelToHomebase](#istraveltohomebase)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_ServiceScheduleRqstApptId](#kq_serviceschedulerqstapptid)
- [KQ_WorkResourceId](#kq_workresourceid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [SchedEndDateTime](#schedenddatetime)
- [SchedStartDateTime](#schedstartdatetime)
- [ServiceScheduleRqstApptId](#serviceschedulerqstapptid)
- [SnapshotCaptureState](#snapshotcapturestate)
- [SystemModstamp](#systemmodstamp)
- [WorkResourceId](#workresourceid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EstimatedTravelDistanceFrom

- **Field API Name:** `EstimatedTravelDistanceFrom__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the estimated travel distance from. Do not include currency symbols or commas.

### EstimatedTravelDistanceTo

- **Field API Name:** `EstimatedTravelDistanceTo__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the estimated travel distance to. Do not include currency symbols or commas.

### EstimatedTravelTimeFromMinutes

- **Field API Name:** `EstimatedTravelTimeFromMinutes__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the estimated travel time from minutes. Do not include currency symbols or commas.

### EstimatedTravelTimeToMinutes

- **Field API Name:** `EstimatedTravelTimeToMinutes__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the estimated travel time to minutes. Do not include currency symbols or commas.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsTravelFromHomebase

- **Field API Name:** `IsTravelFromHomebase__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is travel from homebase (true) or not (false).

### IsTravelToHomebase

- **Field API Name:** `IsTravelToHomebase__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is travel to homebase (true) or not (false).

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### KQ_ServiceScheduleRqstApptId

- **Field API Name:** `KQ_ServiceScheduleRqstApptId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServiceScheduleRqstApptId

### KQ_WorkResourceId

- **Field API Name:** `KQ_WorkResourceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WorkResourceId

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### SchedEndDateTime

- **Field API Name:** `SchedEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the sched end date time.

### SchedStartDateTime

- **Field API Name:** `SchedStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the sched start date time.

### ServiceScheduleRqstApptId

- **Field API Name:** `ServiceScheduleRqstApptId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SnapshotCaptureState

- **Field API Name:** `SnapshotCaptureState__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the snapshot capture state.

### SystemModstamp

- **Field API Name:** `SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last system modification.

### WorkResourceId

- **Field API Name:** `WorkResourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
