---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5c6118bb70eed6c4283f1b9838255617526e7e89835535b346f05f8a6959438
title: Mng Event Session Participant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-managedeventsessionptcpdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventsessionptcpdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ecbd8ae7441cdd84cd42a887074a45f1ea88b05a41cea2c282b8feb996075ee
products:
  - Data 360
---
# Mng Event Session Participant DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `MngEventSessionParticipant_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ManagedEventSessionId** has a FOREIGNKEY relationship with the [Managed Event Session DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventsessiondmo-dmo.md) `Id` field.
- **ManagedEventParticipantId** has a FOREIGNKEY relationship with the [Mng Event Participant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventparticipantdmo-dmo.md) `Id` field.
- **ManagedEventCapacityRsvId** has a FOREIGNKEY relationship with the [Mng Event Capacity Rsv DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventcapacityrsvdmo-dmo.md) `Id` field.


## Fields

- [AttendanceModeType](#attendancemodetype)
- [AttendanceStatus](#attendancestatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsCapacityExempt](#iscapacityexempt)
- [KQ_Id](#kq_id)
- [KQ_ManagedEventCapacityRsvId](#kq_managedeventcapacityrsvid)
- [KQ_ManagedEventParticipantId](#kq_managedeventparticipantid)
- [KQ_ManagedEventSessionId](#kq_managedeventsessionid)
- [ManagedEventCapacityRsvId](#managedeventcapacityrsvid)
- [ManagedEventParticipantId](#managedeventparticipantid)
- [ManagedEventSessionId](#managedeventsessionid)
- [RegistrationDateTime](#registrationdatetime)
- [RegistrationStatus](#registrationstatus)
- [WaitlistAdjustmentDateTime](#waitlistadjustmentdatetime)
- [WaitlistPositionNumber](#waitlistpositionnumber)

### AttendanceModeType

- **Field API Name:** `AttendanceModeType__c`
- **Data Type:** TEXT
- **Description:** This section specifies the mode in which each participant has attended the managed event. Participants may join in various ways, including in-person attendance at the designated venue or virtually via video conferencing platforms. Understanding the attendance mode helps us assess engagement levels and facilitates effective communication. This information will also aid in evaluating the effectiveness of our meeting format and planning future sessions to accommodate all participants' needs.

### AttendanceStatus

- **Field API Name:** `AttendanceStatus__c`
- **Data Type:** TEXT
- **Description:** The participant's attendance status for this managed event session, recording whether they attended in person, attended virtually, or were absent. Used to gauge engagement and follow up with absentees.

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

### IsCapacityExempt

- **Field API Name:** `IsCapacityExempt__c`
- **Data Type:** BOOLEAN
- **Description:** When true, the platform skips all session-level counter increments and capacity evaluation. The participant always lands as Registered at the session level. Typically mirrors the parent ManagedEventParticipant.IsCapacityExempt value but is independently settable.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ManagedEventCapacityRsvId

- **Field API Name:** `KQ_ManagedEventCapacityRsvId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ManagedEventCapacityRsvId

### KQ_ManagedEventParticipantId

- **Field API Name:** `KQ_ManagedEventParticipantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ManagedEventParticipantId

### KQ_ManagedEventSessionId

- **Field API Name:** `KQ_ManagedEventSessionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ManagedEventSessionId

### ManagedEventCapacityRsvId

- **Field API Name:** `ManagedEventCapacityRsvId__c`
- **Data Type:** TEXT
- **Description:** The capacity reservation block that the participant is counted against. If null, the participant is counted against the generic capacity.

### ManagedEventParticipantId

- **Field API Name:** `ManagedEventParticipantId__c`
- **Data Type:** TEXT
- **Description:** The managed event participant associated with this session participant record. Uniquely identifies the attendee and is used to track and manage them across registration, check-in, and communication.

### ManagedEventSessionId

- **Field API Name:** `ManagedEventSessionId__c`
- **Data Type:** TEXT
- **Description:** The managed event session that this participant record is associated with. Different sessions can have different participants.

### RegistrationDateTime

- **Field API Name:** `RegistrationDateTime__c`
- **Data Type:** DATETIME
- **Description:** Timestamp of session participant record creation.

### RegistrationStatus

- **Field API Name:** `RegistrationStatus__c`
- **Data Type:** TEXT
- **Description:** Session lifecycle status. Cancelled on the session is triggered automatically when the parent managed event participant is cancelled.

### WaitlistAdjustmentDateTime

- **Field API Name:** `WaitlistAdjustmentDateTime__c`
- **Data Type:** DATETIME
- **Description:** Timestamp of session-level waitlist adjustment. Null if registered directly to the session.

### WaitlistPositionNumber

- **Field API Name:** `WaitlistPositionNumber__c`
- **Data Type:** DOUBLE
- **Description:** Session queue position. Independent from the event-level waitlist position. Resequenced synchronously on session-level status changes.
