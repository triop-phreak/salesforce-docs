---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e76a30dead34c6ca458e6e0a47eec8334c0c92eb95680e573620f0df63b37148
title: Attendance Recording DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-attendancerecordingdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-attendancerecordingdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c501c0a32029f8eb315e3414fba2eccb62b50717cba9a7529b110038624fdc8
products:
  - Data 360
---
# Attendance Recording DMO

Represents an attendance recording session capturing attendance submissions for a learning context.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AttendanceRecording_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **CourseOfferingId** has a FOREIGNKEY relationship with the [Course Offering DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofferingdmo-dmo.md) `Id` field.
- **LearningProgramId** has a FOREIGNKEY relationship with the [Learning Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningprogramdmo-dmo.md) `Id` field.
- **LearningCourseId** has a FOREIGNKEY relationship with the [Learning Course DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningcoursedmo-dmo.md) `Id` field.
- **AttendancePolicyId** has a FOREIGNKEY relationship with the [Attendance Policy DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-attendancepolicydmo-dmo.md) `Id` field.
- **WhatId** has a FOREIGNKEY relationship with the [Course Offering DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofferingdmo-dmo.md) `Id` field.
- **WhatId** has a FOREIGNKEY relationship with the [Learning DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningdmo-dmo.md) `Id` field.
- **WhatId** has a FOREIGNKEY relationship with the [Learning Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningprogramdmo-dmo.md) `Id` field.
- **WhatId** has a FOREIGNKEY relationship with the [Learning Course DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningcoursedmo-dmo.md) `Id` field.


## Fields

- [AtndSbmsDateTime](#atndsbmsdatetime)
- [AttendanceDate](#attendancedate)
- [AttendancePolicyId](#attendancepolicyid)
- [AttendanceRecordingName](#attendancerecordingname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentsText](#commentstext)
- [CorrectionCount](#correctioncount)
- [CourseOfferingId](#courseofferingid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [IsArchived](#isarchived)
- [IsSystemGenerated](#issystemgenerated)
- [KQ_AttendancePolicyId](#kq_attendancepolicyid)
- [KQ_CourseOfferingId](#kq_courseofferingid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_LearningCourseId](#kq_learningcourseid)
- [KQ_LearningProgramId](#kq_learningprogramid)
- [KQ_LocationId](#kq_locationid)
- [LearningCourseId](#learningcourseid)
- [LearningProgramId](#learningprogramid)
- [LocationId](#locationid)
- [ResolutionTimestamp](#resolutiontimestamp)
- [StatusText](#statustext)
- [Type](#type)
- [WhatId](#whatid)
- [WhatObject](#whatobject)

### AtndSbmsDateTime

- **Field API Name:** `AtndSbmsDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the attendance recording is submitted.

### AttendanceDate

- **Field API Name:** `AttendanceDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when attendance is taken.

### AttendancePolicyId

- **Field API Name:** `AttendancePolicyId__c`
- **Data Type:** TEXT
- **Description:** The attendance policy that's related to the attendance recording.

### AttendanceRecordingName

- **Field API Name:** `AttendanceRecordingName__c`
- **Data Type:** TEXT
- **Description:** The name of the Attendance Recording.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentsText

- **Field API Name:** `CommentsText__c`
- **Data Type:** TEXT
- **Description:** The comments that are associated with the attendance recording.

### CorrectionCount

- **Field API Name:** `CorrectionCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of corrections applied to the attendance recording.

### CourseOfferingId

- **Field API Name:** `CourseOfferingId__c`
- **Data Type:** TEXT
- **Description:** The course offering occurrence that the attendance recording captures.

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
- **Description:** Primary Key

### IndividualId

- **Field API Name:** `IndividualId__c`
- **Data Type:** TEXT
- **Description:** The person who's related to the attendance recording.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsArchived

- **Field API Name:** `IsArchived__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the attendance recording is archived (true) or not (false).

### IsSystemGenerated

- **Field API Name:** `IsSystemGenerated__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the attendance recording is automatically generated (true) or not (false).

### KQ_AttendancePolicyId

- **Field API Name:** `KQ_AttendancePolicyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AttendancePolicyId

### KQ_CourseOfferingId

- **Field API Name:** `KQ_CourseOfferingId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CourseOfferingId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_LearningCourseId

- **Field API Name:** `KQ_LearningCourseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningCourseId

### KQ_LearningProgramId

- **Field API Name:** `KQ_LearningProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningProgramId

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### LearningCourseId

- **Field API Name:** `LearningCourseId__c`
- **Data Type:** TEXT
- **Description:** The learning course occurrence that the attendance recording captures.

### LearningProgramId

- **Field API Name:** `LearningProgramId__c`
- **Data Type:** TEXT
- **Description:** The learning program occurrence that the attendance recording captures.

### LocationId

- **Field API Name:** `LocationId__c`
- **Data Type:** TEXT
- **Description:** The location that's related to the attendance recording.

### ResolutionTimestamp

- **Field API Name:** `ResolutionTimestamp__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the attendance recording is finalized.

### StatusText

- **Field API Name:** `StatusText__c`
- **Data Type:** TEXT
- **Description:** Specifies the current status of the attendance recording.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The type of attendance that's recorded. Possible values: AM, PM, Weekend Roll Call, or Field Trip Arrival.

### WhatId

- **Field API Name:** `WhatId__c`
- **Data Type:** TEXT
- **Description:** The attendance-taking occurrence that the attendance recording captures.

### WhatObject

- **Field API Name:** `WhatObject__c`
- **Data Type:** TEXT
- **Description:** The object for the attendance-taking occurrence that the attendance recording captures.
