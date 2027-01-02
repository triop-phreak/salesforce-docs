---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d878294a367e3b191b68d2409e5176d8156e60272b513d1cfaf9fec88e8dc9f3
title: HealthCondition DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-healthcondition_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-healthcondition_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f9ec3d648789f2cf77a39ff3131a9c699e3b58cb9f86d373edf8398a0f2c3f6
products:
  - Data 360
---
# HealthCondition DLO Mappings

The HealthCondition object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for HealthCondition](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/HealthCondition_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the PatientHealthCondition DMO Object
The HealthCondition DLO is mapped to the [PatientHealthCondition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-patienthealthconditiondmo-dmo.md).


![Mapping diagram for HealthCondition DLO to PatientHealthCondition DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/HealthCondition_to_PatientHealthConditionDmo_def_v3.svg '{"class": "image-lg"}')
* The HealthCondition DLO field **AbatementEndDateTime** maps to the PatientHealthCondition DMO Object **AbatementEndDateTime** field.
* The HealthCondition DLO field **AbatementStartDateTime** maps to the PatientHealthCondition DMO Object **AbatementStartDateTime** field.
* The HealthCondition DLO field **CaseId** maps to the PatientHealthCondition DMO Object **CaseId** field.
* The HealthCondition DLO field **ConditionCodeId** maps to the PatientHealthCondition DMO Object **HealthConditionCodeId** field.
* The HealthCondition DLO field **ConditionStatus** maps to the PatientHealthCondition DMO Object **HealthConditionStatus** field.
* The HealthCondition DLO field **DataSourceObject** maps to the PatientHealthCondition DMO Object **DataSourceObjectId** field.
* The HealthCondition DLO field **DataSource** maps to the PatientHealthCondition DMO Object **DataSourceId** field.
* The HealthCondition DLO field **DiagnosticStatusCategory** maps to the PatientHealthCondition DMO Object **HealthConditionDiagnosticStatus** field.
* The HealthCondition DLO field **Id** maps to the PatientHealthCondition DMO Object **Id** field.
* The HealthCondition DLO field **Name** maps to the PatientHealthCondition DMO Object **NameInterfaceField** field.
* The HealthCondition DLO field **OnsetEndDateTime** maps to the PatientHealthCondition DMO Object **OnsetEndDateTime** field.
* The HealthCondition DLO field **OnsetStartDateTime** maps to the PatientHealthCondition DMO Object **OnsetStartDateTime** field.
* The HealthCondition DLO field **PatientId** maps to the PatientHealthCondition DMO Object **PatientId** field.
* The HealthCondition DLO field **ProblemDefinitionId** maps to the PatientHealthCondition DMO Object **HealthConditionDefinitionId** field.
* The HealthCondition DLO field **ProblemName** maps to the PatientHealthCondition DMO Object **HealthConditionDefName** field.
* The HealthCondition DLO field **RecordCreationDateTime** maps to the PatientHealthCondition DMO Object **OriginalRecordCreationDateTime** field.
* The HealthCondition DLO field **ReportDate** maps to the PatientHealthCondition DMO Object **ReportedDateTime** field.
* The HealthCondition DLO field **Severity** maps to the PatientHealthCondition DMO Object **HealthConditionSeverity** field.
* The HealthCondition DLO field **SiteId** maps to the PatientHealthCondition DMO Object **BodySiteId** field.
* The HealthCondition DLO field **StageId** maps to the PatientHealthCondition DMO Object **HealthConditionStageId** field.
