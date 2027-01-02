---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69a1d8cb593a52610c49330fa85cfec2d7e27e426bef9a6cefc0ffaa7e137560
title: Attendance Source Data DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-attendancesourcedatadmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-attendancesourcedatadmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d92a0e592a62440f0c2cdc57c363a46c7c21c7f5ad2b6c0390128c78ce60d14
products:
  - Data 360
---
# Attendance Source Data DMO

Represents raw attendance source data captured from an external or device-based attendance source.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AttendanceSourceData_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AttendanceEntryId** has a FOREIGNKEY relationship with the [Attendance Entry DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-attendanceentrydmo-dmo.md) `Id` field.
- **AttendantId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **SourceTypeId** has a FOREIGNKEY relationship with the [Attendance Source Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-attendancesourcetypedmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.


## Fields

- [AttendanceEntryId](#attendanceentryid)
- [AttendanceSourceDataName](#attendancesourcedataname)
- [AttendantId](#attendantid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentsText](#commentstext)
- [ConfidenceScorePercent](#confidencescorepercent)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExcpValidFromDateTime](#excpvalidfromdatetime)
- [ExcpValidToDateTime](#excpvalidtodatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRejectedFromResolution](#isrejectedfromresolution)
- [IsUsedForResolution](#isusedforresolution)
- [KQ_AttendanceEntryId](#kq_attendanceentryid)
- [KQ_AttendantId](#kq_attendantid)
- [KQ_Id](#kq_id)
- [KQ_LocationId](#kq_locationid)
- [KQ_SourceTypeId](#kq_sourcetypeid)
- [LocationId](#locationid)
- [RawCode](#rawcode)
- [RawSignalText](#rawsignaltext)
- [RejectionReasonText](#rejectionreasontext)
- [SourceDataDate](#sourcedatadate)
- [SourcePayloadText](#sourcepayloadtext)
- [SourceSystemName](#sourcesystemname)
- [SourceTypeId](#sourcetypeid)
- [SrcDataTimestamp](#srcdatatimestamp)
- [SubmissionTimestamp](#submissiontimestamp)

### AttendanceEntryId

- **Field API Name:** `AttendanceEntryId__c`
- **Data Type:** TEXT
- **Description:** The attendance entry that's related to the attendance source data.

### AttendanceSourceDataName

- **Field API Name:** `AttendanceSourceDataName__c`
- **Data Type:** TEXT
- **Description:** The name of the Attendance Source Data.

### AttendantId

- **Field API Name:** `AttendantId__c`
- **Data Type:** TEXT
- **Description:** The contact whose attendance signal is captured.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentsText

- **Field API Name:** `CommentsText__c`
- **Data Type:** TEXT
- **Description:** The comments that are associated with the attendance source data.

### ConfidenceScorePercent

- **Field API Name:** `ConfidenceScorePercent__c`
- **Data Type:** PERCENT
- **Description:** The score that indicates the reliability of an attendance signal.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExcpValidFromDateTime

- **Field API Name:** `ExcpValidFromDateTime__c`
- **Data Type:** DATETIME
- **Description:** The start of the time period when the attendance source data is used to populate attendance entries created within that window. For example, the start of a planned or parent-reported absence that spans multiple days.

### ExcpValidToDateTime

- **Field API Name:** `ExcpValidToDateTime__c`
- **Data Type:** DATETIME
- **Description:** The end of the time period when the attendance source data is used to populate attendance entries created within that window. For example, the end of a planned or parent-reported absence that spans multiple days.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRejectedFromResolution

- **Field API Name:** `IsRejectedFromResolution__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the attendance source data is excluded from the final attendance outcome (true) or not (false).

### IsUsedForResolution

- **Field API Name:** `IsUsedForResolution__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the attendance source data influences the attendance outcome (true) or not (false).

### KQ_AttendanceEntryId

- **Field API Name:** `KQ_AttendanceEntryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AttendanceEntryId

### KQ_AttendantId

- **Field API Name:** `KQ_AttendantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AttendantId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_SourceTypeId

- **Field API Name:** `KQ_SourceTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceTypeId

### LocationId

- **Field API Name:** `LocationId__c`
- **Data Type:** TEXT
- **Description:** The location that's related to the attendance source data.

### RawCode

- **Field API Name:** `RawCode__c`
- **Data Type:** TEXT
- **Description:** The unprocessed attendance code value from the source system.

### RawSignalText

- **Field API Name:** `RawSignalText__c`
- **Data Type:** TEXT
- **Description:** Specifies the unprocessed attendance status from the source system before reaching a policy-based resolution.

### RejectionReasonText

- **Field API Name:** `RejectionReasonText__c`
- **Data Type:** TEXT
- **Description:** Specifies the reason why the attendance source data is excluded from attendance resolution.

### SourceDataDate

- **Field API Name:** `SourceDataDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the attendance signal is captured.

### SourcePayloadText

- **Field API Name:** `SourcePayloadText__c`
- **Data Type:** TEXT
- **Description:** The raw data from the source system.

### SourceSystemName

- **Field API Name:** `SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** The name of the external system that captures the attendance signal.

### SourceTypeId

- **Field API Name:** `SourceTypeId__c`
- **Data Type:** TEXT
- **Description:** The attendance source type that's related to the attendance source data.

### SrcDataTimestamp

- **Field API Name:** `SrcDataTimestamp__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the attendance signal is captured.

### SubmissionTimestamp

- **Field API Name:** `SubmissionTimestamp__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the attendance signal is submitted.
