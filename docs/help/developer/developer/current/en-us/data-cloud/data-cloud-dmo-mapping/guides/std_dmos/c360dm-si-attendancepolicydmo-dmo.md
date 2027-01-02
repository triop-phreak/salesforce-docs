---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db08676814422d3f6b7b47367aa78cbc56185ba8cdc6b8e02397623bf852d5e1
title: Attendance Policy DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-attendancepolicydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-attendancepolicydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56c7321f296b4f96c0c5109fe607741cfbe408f8def2ca550aab03409940c347
products:
  - Data 360
---
# Attendance Policy DMO

Represents an attendance policy that governs attendance tracking for learning programs, courses, and offerings.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AttendancePolicy_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DefaultAttendanceCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.


## Fields

- [ApplicableLevelText](#applicableleveltext)
- [AttendanceModelText](#attendancemodeltext)
- [AttendancePolicyName](#attendancepolicyname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChronicAbsenceThresholdPct](#chronicabsencethresholdpct)
- [CommentsText](#commentstext)
- [CorWindowHrNumber](#corwindowhrnumber)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DefaultAttendanceCodeId](#defaultattendancecodeid)
- [EarlyDeptrThresholdMnNbr](#earlydeptrthresholdmnnbr)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsAdminOverrideAllowed](#isadminoverrideallowed)
- [IsClerkOverrideAllowed](#isclerkoverrideallowed)
- [IsCorrectionAllowed](#iscorrectionallowed)
- [IsRemoteAttendanceCounted](#isremoteattendancecounted)
- [KQ_DefaultAttendanceCodeId](#kq_defaultattendancecodeid)
- [KQ_Id](#kq_id)
- [MinConfidenceThresholdPct](#minconfidencethresholdpct)
- [SubmissionModeText](#submissionmodetext)
- [TardyThresholdMinutesNumber](#tardythresholdminutesnumber)

### ApplicableLevelText

- **Field API Name:** `ApplicableLevelText__c`
- **Data Type:** TEXT
- **Description:** Specifies the level of academic offering that the policy applies to.

### AttendanceModelText

- **Field API Name:** `AttendanceModelText__c`
- **Data Type:** TEXT
- **Description:** Specifies the attendance tracking model used by the policy.

### AttendancePolicyName

- **Field API Name:** `AttendancePolicyName__c`
- **Data Type:** TEXT
- **Description:** The name of the Attendance Policy.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChronicAbsenceThresholdPct

- **Field API Name:** `ChronicAbsenceThresholdPct__c`
- **Data Type:** PERCENT
- **Description:** The percentage of absences at which a student is considered chronically absent.

### CommentsText

- **Field API Name:** `CommentsText__c`
- **Data Type:** TEXT
- **Description:** The comments that are associated with the attendance policy.

### CorWindowHrNumber

- **Field API Name:** `CorWindowHrNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of hours after an attendance recording is submitted during which corrections are allowed.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DefaultAttendanceCodeId

- **Field API Name:** `DefaultAttendanceCodeId__c`
- **Data Type:** TEXT
- **Description:** The default code set that's related to the attendance policy.

### EarlyDeptrThresholdMnNbr

- **Field API Name:** `EarlyDeptrThresholdMnNbr__c`
- **Data Type:** DOUBLE
- **Description:** The number of minutes before the end of a session when a departure is classified as early.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the attendance policy is active (true) or not (false).

### IsAdminOverrideAllowed

- **Field API Name:** `IsAdminOverrideAllowed__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether an admin can override recorded attendance (true) or not (false).

### IsClerkOverrideAllowed

- **Field API Name:** `IsClerkOverrideAllowed__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether a clerk can override recorded attendance (true) or not (false).

### IsCorrectionAllowed

- **Field API Name:** `IsCorrectionAllowed__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether attendance records can be corrected (true) or not (false).

### IsRemoteAttendanceCounted

- **Field API Name:** `IsRemoteAttendanceCounted__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether remote attendance counts as present (true) or not (false).

### KQ_DefaultAttendanceCodeId

- **Field API Name:** `KQ_DefaultAttendanceCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DefaultAttendanceCodeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MinConfidenceThresholdPct

- **Field API Name:** `MinConfidenceThresholdPct__c`
- **Data Type:** PERCENT
- **Description:** The minimum confidence score required for an automated attendance signal to be accepted without manual review.

### SubmissionModeText

- **Field API Name:** `SubmissionModeText__c`
- **Data Type:** TEXT
- **Description:** Specifies the method used to submit attendance.

### TardyThresholdMinutesNumber

- **Field API Name:** `TardyThresholdMinutesNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of minutes past the start of a session when a late arrival is classified as tardy.
