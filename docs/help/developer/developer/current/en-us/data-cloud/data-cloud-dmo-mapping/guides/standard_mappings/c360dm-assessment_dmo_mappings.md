---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 493792fc2203d50d086d42fe52ce1864aa22eaf98a444d51b3b23a0b655a50e2
title: Assessment DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-assessment_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-assessment_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d6a4f1b4186897d49863c53974a8e7fec3cd2d1af0b2a78f7dc4b18d786bb8f
products:
  - Data 360
---
# Assessment DLO Mappings

The Assessment object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Assessment](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Assessment_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Assessment DMO Object
The Assessment DLO is mapped to the [Assessment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-assessmentdmo-dmo.md).


![Mapping diagram for Assessment DLO to Assessment DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Assessment_to_AssessmentDmo_def_v3.svg '{"class": "image-lg"}')
* The Assessment DLO field **AccountId** maps to the Assessment DMO Object **SubjectId** field.
* The Assessment DLO field **AssessmentStatus** maps to the Assessment DMO Object **AssessmentStatus** field.
* The Assessment DLO field **CreatedDate** maps to the Assessment DMO Object **CreatedDate** field.
* The Assessment DLO field **DataSource** maps to the Assessment DMO Object **DataSourceId** field.
* The Assessment DLO field **DataSourceObject** maps to the Assessment DMO Object **DataSourceObjectId** field.
* The Assessment DLO field **EffectiveDateTime** maps to the Assessment DMO Object **EffectiveDateTime** field.
* The Assessment DLO field **ExpirationDateTime** maps to the Assessment DMO Object **ExpirationDateTime** field.
* The Assessment DLO field **Id** maps to the Assessment DMO Object **Id** field.
* The Assessment DLO field **Name** maps to the Assessment DMO Object **NameInterfaceField** field.
* The Assessment DLO field **ParentId** maps to the Assessment DMO Object **ParentAssessmentId** field.
* The Assessment DLO field **ResponseContextId** maps to the Assessment DMO Object **AssessmentContextId** field.
* The Assessment DLO field **Score** maps to the Assessment DMO Object **Score** field.
* The Assessment DLO field **Type** maps to the Assessment DMO Object **AssessmentType** field.
