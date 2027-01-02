---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04afb1a331ed39adf553796e5cbdb45aac5f895389fab643177f98d62aac4278
title: HealthConditionDetail DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-healthconditiondetail_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-healthconditiondetail_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40296117678d1e0b0808ae7c1404734e0ea6a05133c5ba960bc0d156c307aa0b
products:
  - Data 360
---
# HealthConditionDetail DLO Mappings

The HealthConditionDetail object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for HealthConditionDetail](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/HealthConditionDetail_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the PatientHealthConditionDetail DMO Object
The HealthConditionDetail DLO is mapped to the [PatientHealthConditionDetail DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-patienthealthconditiondetaildmo-dmo.md).


![Mapping diagram for HealthConditionDetail DLO to PatientHealthConditionDetail DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/HealthConditionDetail_to_PatientHealthConditionDetailDmo_def_v3.svg '{"class": "image-lg"}')
* The HealthConditionDetail DLO field **DataSourceObject** maps to the PatientHealthConditionDetail DMO Object **DataSourceObjectId** field.
* The HealthConditionDetail DLO field **DataSource** maps to the PatientHealthConditionDetail DMO Object **DataSourceId** field.
* The HealthConditionDetail DLO field **DetailCodeIDObject** maps to the PatientHealthConditionDetail DMO Object **HealthConditionCodeObject** field.
* The HealthConditionDetail DLO field **DetailCodeId** maps to the PatientHealthConditionDetail DMO Object **HealthConditionCodeId** field.
* The HealthConditionDetail DLO field **DetailType** maps to the PatientHealthConditionDetail DMO Object **PatientHealthConditionDetailType** field.
* The HealthConditionDetail DLO field **HealthConditionId** maps to the PatientHealthConditionDetail DMO Object **PatientHealthConditionId** field.
* The HealthConditionDetail DLO field **Id** maps to the PatientHealthConditionDetail DMO Object **Id** field.
* The HealthConditionDetail DLO field **Name** maps to the PatientHealthConditionDetail DMO Object **NameInterfaceField** field.
