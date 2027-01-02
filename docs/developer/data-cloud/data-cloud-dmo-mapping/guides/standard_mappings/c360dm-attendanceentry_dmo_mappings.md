---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77e341795ccd6a4e09aa73c21b64c944f725e1f522a2f39eec48db2b7c1cf83f
title: AttendanceEntry DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-attendanceentry_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-attendanceentry_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f727289358ebe8124e16e2928277cc6b8d46bb7c5aec99d675008285f94b6c9
products:
  - Data 360
---
# AttendanceEntry DLO Mappings

The AttendanceEntry object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for AttendanceEntry](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AttendanceEntry_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the AttendanceEntry DMO Object
The AttendanceEntry DLO is mapped to the [AttendanceEntry DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-attendanceentrydmo-dmo.md).


![Mapping diagram for AttendanceEntry DLO to AttendanceEntry DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AttendanceEntry_to_AttendanceEntryDmo_def_v3.svg '{"class": "image-lg"}')
* The AttendanceEntry DLO field **Name** maps to the AttendanceEntry DMO Object **AttendanceEntryName** field.
* The AttendanceEntry DLO field **DataSource** maps to the AttendanceEntry DMO Object **DataSourceId** field.
* The AttendanceEntry DLO field **DataSourceObject** maps to the AttendanceEntry DMO Object **DataSourceObjectId** field.
* The AttendanceEntry DLO field **Id** maps to the AttendanceEntry DMO Object **Id** field.
* The AttendanceEntry DLO field **AttendanceRecordingId** maps to the AttendanceEntry DMO Object **AttendanceRecordingId** field.
* The AttendanceEntry DLO field **AttendanceEntrySubmissionDt** maps to the AttendanceEntry DMO Object **AtndEntrSbmsDateTime** field.
* The AttendanceEntry DLO field **Start_Time_Transformed** maps to the AttendanceEntry DMO Object **StartDateTime** field.
* The AttendanceEntry DLO field **End_Time_Transformed** maps to the AttendanceEntry DMO Object **EndDateTime** field.
* The AttendanceEntry DLO field **Comments** maps to the AttendanceEntry DMO Object **CommentsText** field.
* The AttendanceEntry DLO field **CodeId** maps to the AttendanceEntry DMO Object **CodeId** field.
* The AttendanceEntry DLO field **CodeValue** maps to the AttendanceEntry DMO Object **CodeValueText** field.
* The AttendanceEntry DLO field **Status** maps to the AttendanceEntry DMO Object **StatusText** field.
* The AttendanceEntry DLO field **WhereId** maps to the AttendanceEntry DMO Object **LocationId** field.
* The AttendanceEntry DLO field **WhoId** maps to the AttendanceEntry DMO Object **IndividualId** field.
* The AttendanceEntry DLO field **Attendance_Date_Transformed** maps to the AttendanceEntry DMO Object **AttendanceDate** field.
* The AttendanceEntry DLO field **Is_Resolved_Transformed** maps to the AttendanceEntry DMO Object **IsResolved** field.
* The AttendanceEntry DLO field **Is_Active_Transformed** maps to the AttendanceEntry DMO Object **IsActive** field.
* The AttendanceEntry DLO field **CorrectionReason** maps to the AttendanceEntry DMO Object **CorrectionReasonText** field.
* The AttendanceEntry DLO field **CorrectedById** maps to the AttendanceEntry DMO Object **CorrectedById** field.
* The AttendanceEntry DLO field **CorrectedAt** maps to the AttendanceEntry DMO Object **CorrectedDateTime** field.
* The AttendanceEntry DLO field **Is_Overridden_Transformed** maps to the AttendanceEntry DMO Object **IsOverridden** field.
* The AttendanceEntry DLO field **ConfidenceScore** maps to the AttendanceEntry DMO Object **ConfidenceScorePercent** field.
* The AttendanceEntry DLO field **Is_Counted_Toward_Absence_Transformed** maps to the AttendanceEntry DMO Object **IsCountedTowardAbsence** field.
* The AttendanceEntry DLO field **Is_Archived_Transformed** maps to the AttendanceEntry DMO Object **IsArchived** field.
* The AttendanceEntry DLO field **ParentOrGuardianId** maps to the AttendanceEntry DMO Object **ParentOrGuardianId** field.
