---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae34ef828e8b03dd1cefa03937cb5e1aa45feb3376d8fbc282e22cec230a94cc
title: Employment DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-employment_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-employment_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7181222f9163395ec8dd27b62cf585f92bb5e0cb5b28aa5de57ee5e44f5051d
products:
  - Data 360
---
# Employment DLO Mappings

The Employment object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Employment](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Employment_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Employment DMO Object
The Employment DLO is mapped to the [Employment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-employmentdmo-dmo.md).


![Mapping diagram for Employment DLO to Employment DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Employment_to_EmploymentDmo_def_v3.svg '{"class": "image-lg"}')
* The Employment DLO field **DataSource** maps to the Employment DMO Object **DataSourceId** field.
* The Employment DLO field **DataSourceObject** maps to the Employment DMO Object **DataSourceObjectId** field.
* The Employment DLO field **Employee2Id** maps to the Employment DMO Object **EmployeeId** field.
* The Employment DLO field **EmployeeUserId** maps to the Employment DMO Object **EmployeeUserId** field.
* The Employment DLO field **EmploymentType** maps to the Employment DMO Object **EmploymentType** field.
* The Employment DLO field **Id** maps to the Employment DMO Object **Id** field.
* The Employment DLO field **Mapped_Effective_From_Date** maps to the Employment DMO Object **EffectiveFromDate** field.
* The Employment DLO field **Mapped_Effective_To_Date** maps to the Employment DMO Object **EffectiveToDate** field.
* The Employment DLO field **Name** maps to the Employment DMO Object **NameInterfaceField** field.
* The Employment DLO field **ScheduleType** maps to the Employment DMO Object **EmploymentScheduleType** field.
* The Employment DLO field **Status** maps to the Employment DMO Object **EmploymentStatus** field.
