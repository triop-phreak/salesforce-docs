---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4882ea1ce615b28680e54554281c5205fffe2a1d03984ce55f4fdf7d85786b7
title: Skill DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-skill_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-skill_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86403c23b0401d97c29008bee5b7311ef023daddb8c6ffc552b288186890bcb9
products:
  - Data 360
---
# Skill DLO Mappings

The Skill object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Skill](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Skill_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Skill DMO Object
The Skill DLO is mapped to the [Skill DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-skilldmo-dmo.md).


![Mapping diagram for Skill DLO to Skill DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Skill_to_SkillDmo_def_v3.svg '{"class": "image-lg"}')
* The Skill DLO field **MasterLabel** maps to the Skill DMO Object **NameInterfaceField** field.
* The Skill DLO field **DataSourceObject** maps to the Skill DMO Object **DataSourceObjectId** field.
* The Skill DLO field **DataSource** maps to the Skill DMO Object **DataSourceId** field.
* The Skill DLO field **Id** maps to the Skill DMO Object **Id** field.
