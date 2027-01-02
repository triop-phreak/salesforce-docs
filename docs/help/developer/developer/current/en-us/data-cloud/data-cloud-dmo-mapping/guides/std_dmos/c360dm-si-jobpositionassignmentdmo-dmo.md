---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b99f5686cf59db7971e8a1e496fb25150066b0abb0376e0ebc733ac8e90ef1f
title: Job Position Assignment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-jobpositionassignmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-jobpositionassignmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28e6e215a5dcd530bf1602bfe56747f6b8e6ca336c261b99a1cd2d01096f99ed
products:
  - Data 360
---
# Job Position Assignment DMO

Represents the assignment of a person to a specific JobPositionShift on a specific day. 
Eg: Upcoming Assignment on Morning Shift

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `JobPositionAssignment_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssignedAccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **AssignedAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **AssignedJobPositionShiftId** has a FOREIGNKEY relationship with the [Job Position Shift DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-jobpositionshiftdmo-dmo.md) `Id` field.
- **JobPositionId** has a FOREIGNKEY relationship with the [Job Position DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-jobpositiondmo-dmo.md) `Id` field.
- **RelatedVolunteerInitiativeId** has a FOREIGNKEY relationship with the [Volunteer Initiative DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-volunteerinitiativedmo-dmo.md) `Id` field.


## Fields

- [ActualDurationHours](#actualdurationhours)
- [ActualEndDateTime](#actualenddatetime)
- [ActualStartDateTime](#actualstartdatetime)
- [AssignedAccountContactId](#assignedaccountcontactid)
- [AssignedAccountId](#assignedaccountid)
- [AssignedJobPositionShiftId](#assignedjobpositionshiftid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DoesCountTowardShiftCapacity](#doescounttowardshiftcapacity)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [JobPositionId](#jobpositionid)
- [KQ_AssignedAccountContactId](#kq_assignedaccountcontactid)
- [KQ_AssignedAccountId](#kq_assignedaccountid)
- [KQ_AssignedJobPositionShiftId](#kq_assignedjobpositionshiftid)
- [KQ_Id](#kq_id)
- [KQ_JobPositionId](#kq_jobpositionid)
- [KQ_RelatedVolunteerInitiativeId](#kq_relatedvolunteerinitiativeid)
- [RelatedVolunteerInitiativeId](#relatedvolunteerinitiativeid)
- [ScheduledEndDateTime](#scheduledenddatetime)
- [ScheduledStartDateTime](#scheduledstartdatetime)
- [Status](#status)

### ActualDurationHours

- **Field API Name:** `ActualDurationHours__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the actual duration hours. Do not include currency symbols or commas.

### ActualEndDateTime

- **Field API Name:** `ActualEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the actual end date time.

### ActualStartDateTime

- **Field API Name:** `ActualStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the actual start date time.

### AssignedAccountContactId

- **Field API Name:** `AssignedAccountContactId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AssignedAccountId

- **Field API Name:** `AssignedAccountId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AssignedJobPositionShiftId

- **Field API Name:** `AssignedJobPositionShiftId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### DoesCountTowardShiftCapacity

- **Field API Name:** `DoesCountTowardShiftCapacity__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record does count toward shift capacity (true) or not (false).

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

### KQ_AssignedAccountContactId

- **Field API Name:** `KQ_AssignedAccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssignedAccountContactId

### KQ_AssignedAccountId

- **Field API Name:** `KQ_AssignedAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssignedAccountId

### KQ_AssignedJobPositionShiftId

- **Field API Name:** `KQ_AssignedJobPositionShiftId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssignedJobPositionShiftId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_JobPositionId

- **Field API Name:** `KQ_JobPositionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for JobPositionId

### KQ_RelatedVolunteerInitiativeId

- **Field API Name:** `KQ_RelatedVolunteerInitiativeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedVolunteerInitiativeId

### RelatedVolunteerInitiativeId

- **Field API Name:** `RelatedVolunteerInitiativeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ScheduledEndDateTime

- **Field API Name:** `ScheduledEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the scheduled end date time.

### ScheduledStartDateTime

- **Field API Name:** `ScheduledStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the scheduled start date time.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of this record.
