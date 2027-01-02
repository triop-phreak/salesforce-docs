---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ceb7d438983c6ed4e4ebad14e50fcc93560152b972a90cb0cb8c7ba7bf1c0f9c
title: Competency DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-competency_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-competency_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ea3a14a25b71ba96eb65ff33724584d243aa552548bd0739ce5735904bcc1d8
products:
  - Data 360
---
# Competency DLO Mappings

The Competency object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Competency](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Competency_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Competency DMO Object
The Competency DLO is mapped to the [Competency DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-competencydmo-dmo.md).


![Mapping diagram for Competency DLO to Competency DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Competency_to_CompetencyDmo_def_v3.svg '{"class": "image-lg"}')
* The Competency DLO field **Category** maps to the Competency DMO Object **Category** field.
* The Competency DLO field **DataSource** maps to the Competency DMO Object **DataSourceId** field.
* The Competency DLO field **DataSourceObject** maps to the Competency DMO Object **DataSourceObjectId** field.
* The Competency DLO field **Description** maps to the Competency DMO Object **Description** field.
* The Competency DLO field **Id** maps to the Competency DMO Object **Id** field.
* The Competency DLO field **Name** maps to the Competency DMO Object **CompetencyName** field.
* The Competency DLO field **SfdcOrganizationId** maps to the Competency DMO Object **InternalOrganizationId** field.

## Mappings to the Skill DMO Object
The Competency DLO is mapped to the [Skill DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-skilldmo-dmo.md).


![Mapping diagram for Competency DLO to Skill DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Competency_to_SkillDmo_def_v3.svg '{"class": "image-lg"}')
* The Competency DLO field **Category** maps to the Skill DMO Object **SkillCategory** field.
* The Competency DLO field **DataSourceObject** maps to the Skill DMO Object **DataSourceObjectId** field.
* The Competency DLO field **DataSource** maps to the Skill DMO Object **DataSourceId** field.
* The Competency DLO field **Description** maps to the Skill DMO Object **Description** field.
* The Competency DLO field **Id** maps to the Skill DMO Object **Id** field.
* The Competency DLO field **Name** maps to the Skill DMO Object **NameInterfaceField** field.
