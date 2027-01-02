---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b08f898e5c6ed2f87d53f60ee9592cabc64d2f1f7f657f8a3b481847dc567128
title: AttendancePolicy DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-attendancepolicy_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-attendancepolicy_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30779cd2656a64bf55d87595ab5388bbbdda5e6650b17e2bfbdf6af698f0b2e0
products:
  - Data 360
---
# AttendancePolicy DLO Mappings

The AttendancePolicy object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for AttendancePolicy](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AttendancePolicy_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the AttendancePolicy DMO Object
The AttendancePolicy DLO is mapped to the [AttendancePolicy DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-attendancepolicydmo-dmo.md).


![Mapping diagram for AttendancePolicy DLO to AttendancePolicy DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AttendancePolicy_to_AttendancePolicyDmo_def_v3.svg '{"class": "image-lg"}')
* The AttendancePolicy DLO field **Name** maps to the AttendancePolicy DMO Object **AttendancePolicyName** field.
* The AttendancePolicy DLO field **DataSource** maps to the AttendancePolicy DMO Object **DataSourceId** field.
* The AttendancePolicy DLO field **DataSourceObject** maps to the AttendancePolicy DMO Object **DataSourceObjectId** field.
* The AttendancePolicy DLO field **Id** maps to the AttendancePolicy DMO Object **Id** field.
* The AttendancePolicy DLO field **Is_Active_Transformed** maps to the AttendancePolicy DMO Object **IsActive** field.
* The AttendancePolicy DLO field **AttendanceModel** maps to the AttendancePolicy DMO Object **AttendanceModelText** field.
* The AttendancePolicy DLO field **SubmissionMode** maps to the AttendancePolicy DMO Object **SubmissionModeText** field.
* The AttendancePolicy DLO field **ApplicableLevel** maps to the AttendancePolicy DMO Object **ApplicableLevelText** field.
* The AttendancePolicy DLO field **Is_Correction_Allowed_Transformed** maps to the AttendancePolicy DMO Object **IsCorrectionAllowed** field.
* The AttendancePolicy DLO field **CorrectionWindow** maps to the AttendancePolicy DMO Object **CorWindowHrNumber** field.
* The AttendancePolicy DLO field **Is_Clerk_Override_Allowed_Transformed** maps to the AttendancePolicy DMO Object **IsClerkOverrideAllowed** field.
* The AttendancePolicy DLO field **Is_Admin_Override_Allowed_Transformed** maps to the AttendancePolicy DMO Object **IsAdminOverrideAllowed** field.
* The AttendancePolicy DLO field **MinimumConfidenceThreshold** maps to the AttendancePolicy DMO Object **MinConfidenceThresholdPct** field.
* The AttendancePolicy DLO field **DefaultAttendanceCodeId** maps to the AttendancePolicy DMO Object **DefaultAttendanceCodeId** field.
* The AttendancePolicy DLO field **TardyThresholdMinutes** maps to the AttendancePolicy DMO Object **TardyThresholdMinutesNumber** field.
* The AttendancePolicy DLO field **EarlyDepartureThresholdMinutes** maps to the AttendancePolicy DMO Object **EarlyDeptrThresholdMnNbr** field.
* The AttendancePolicy DLO field **Is_Remote_Attendance_Counted_Transformed** maps to the AttendancePolicy DMO Object **IsRemoteAttendanceCounted** field.
* The AttendancePolicy DLO field **ChronicAbsenceThreshold** maps to the AttendancePolicy DMO Object **ChronicAbsenceThresholdPct** field.
* The AttendancePolicy DLO field **Comments** maps to the AttendancePolicy DMO Object **CommentsText** field.
