---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75667df3cd1d15adf79da01c69f27cdb37c2edc0a8101225a5d942f317a925eb
title: Sprint DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-sprint_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-sprint_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1311521f25dd074d4642854a5de21186cfcef106d21a8a9549ae6e192e71876
products:
  - Data 360
---
# Sprint DLO Mappings

The Sprint object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Sprint](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Sprint_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Sprint DMO Object
The Sprint DLO is mapped to the [Sprint DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-sprintdmo-dmo.md).


![Mapping diagram for Sprint DLO to Sprint DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Sprint_to_SprintDmo_def_v3.svg '{"class": "image-lg"}')
* The Sprint DLO field **Id** maps to the Sprint DMO Object **Id** field.
* The Sprint DLO field **Status** maps to the Sprint DMO Object **Status** field.
* The Sprint DLO field **EffectiveStartDate** maps to the Sprint DMO Object **EffectiveStartDate** field.
* The Sprint DLO field **EffectiveEndDate** maps to the Sprint DMO Object **EffectiveEndDate** field.
* The Sprint DLO field **CompletedPercentage** maps to the Sprint DMO Object **CompletedPercentage** field.
* The Sprint DLO field **DataSource** maps to the Sprint DMO Object **DataSourceId** field.
* The Sprint DLO field **DataSourceObject** maps to the Sprint DMO Object **DataSourceObjectId** field.
