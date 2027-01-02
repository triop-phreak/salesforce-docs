---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30a87f73ec11d3a2aa5cd0613dd36efd1d8360b687f699a72ae2ecf2baa4b1f6
title: Attendance Entry DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-attendanceentrydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-attendanceentrydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a73e9091363ec0e721f5e8f7187c97828c6172eac094a14155d161dd230df4b3
products:
  - Data 360
---
# Attendance Entry DMO

Represents an individual attendance entry recording the attendance status of a student for a session.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AttendanceEntry_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AttendanceRecordingId** has a FOREIGNKEY relationship with the [Attendance Recording DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-attendancerecordingdmo-dmo.md) `Id` field.
- **CodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **CorrectedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ParentOrGuardianId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [AtndEntrSbmsDateTime](#atndentrsbmsdatetime)
- [AttendanceDate](#attendancedate)
- [AttendanceEntryName](#attendanceentryname)
- [AttendanceRecordingId](#attendancerecordingid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CodeId](#codeid)
- [CodeValueText](#codevaluetext)
- [CommentsText](#commentstext)
- [ConfidenceScorePercent](#confidencescorepercent)
- [CorrectedById](#correctedbyid)
- [CorrectedDateTime](#correcteddatetime)
- [CorrectionReasonText](#correctionreasontext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsArchived](#isarchived)
- [IsCountedTowardAbsence](#iscountedtowardabsence)
- [IsOverridden](#isoverridden)
- [IsResolved](#isresolved)
- [KQ_AttendanceRecordingId](#kq_attendancerecordingid)
- [KQ_CodeId](#kq_codeid)
- [KQ_CorrectedById](#kq_correctedbyid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_LocationId](#kq_locationid)
- [KQ_ParentOrGuardianId](#kq_parentorguardianid)
- [LocationId](#locationid)
- [ParentOrGuardianId](#parentorguardianid)
- [StartDateTime](#startdatetime)
- [StatusText](#statustext)

### AtndEntrSbmsDateTime

- **Field API Name:** `AtndEntrSbmsDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the attendance entry is submitted.

### AttendanceDate

- **Field API Name:** `AttendanceDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the attendance is taken.

### AttendanceEntryName

- **Field API Name:** `AttendanceEntryName__c`
- **Data Type:** TEXT
- **Description:** The name of the Attendance Entry.

### AttendanceRecordingId

- **Field API Name:** `AttendanceRecordingId__c`
- **Data Type:** TEXT
- **Description:** The attendance recording record that's related to the attendance entry.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CodeId

- **Field API Name:** `CodeId__c`
- **Data Type:** TEXT
- **Description:** The code set that's related to the attendance entry.

### CodeValueText

- **Field API Name:** `CodeValueText__c`
- **Data Type:** TEXT
- **Description:** The cached value of the code set that's used for reporting.

### CommentsText

- **Field API Name:** `CommentsText__c`
- **Data Type:** TEXT
- **Description:** The comments that are associated with the attendance entry.

### ConfidenceScorePercent

- **Field API Name:** `ConfidenceScorePercent__c`
- **Data Type:** PERCENT
- **Description:** The overall confidence score for the final attendance outcome of the attendance entry.

### CorrectedById

- **Field API Name:** `CorrectedById__c`
- **Data Type:** TEXT
- **Description:** The user who corrects the attendance entry.

### CorrectedDateTime

- **Field API Name:** `CorrectedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the attendance entry is corrected.

### CorrectionReasonText

- **Field API Name:** `CorrectionReasonText__c`
- **Data Type:** TEXT
- **Description:** Specifies the reason why the attendance entry is corrected.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndDateTime

- **Field API Name:** `EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The time when the contact's attendance ends.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### IndividualId

- **Field API Name:** `IndividualId__c`
- **Data Type:** TEXT
- **Description:** The person who's related to the attendance entry.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the attendance entry is the current active version (true) or not (false).

### IsArchived

- **Field API Name:** `IsArchived__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the attendance entry is archived (true) or not (false).

### IsCountedTowardAbsence

- **Field API Name:** `IsCountedTowardAbsence__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the attendance entry counts toward the absence total (true) or not (false).

### IsOverridden

- **Field API Name:** `IsOverridden__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the attendance entry is overridden (true) or not (false).

### IsResolved

- **Field API Name:** `IsResolved__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the attendance entry is the resolved final outcome (true) or not (false).

### KQ_AttendanceRecordingId

- **Field API Name:** `KQ_AttendanceRecordingId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AttendanceRecordingId

### KQ_CodeId

- **Field API Name:** `KQ_CodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CodeId

### KQ_CorrectedById

- **Field API Name:** `KQ_CorrectedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CorrectedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_ParentOrGuardianId

- **Field API Name:** `KQ_ParentOrGuardianId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentOrGuardianId

### LocationId

- **Field API Name:** `LocationId__c`
- **Data Type:** TEXT
- **Description:** The location that's related to the attendance entry.

### ParentOrGuardianId

- **Field API Name:** `ParentOrGuardianId__c`
- **Data Type:** TEXT
- **Description:** The parent or guardian contact that's related to the attendance entry.

### StartDateTime

- **Field API Name:** `StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The time when the contact's attendance starts.

### StatusText

- **Field API Name:** `StatusText__c`
- **Data Type:** TEXT
- **Description:** The attendance status of the contact.
