---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61e5da30f6379996ac596d3d9aa507e20a83579ea92d64042964a29eafd0410c
title: ProblemDefinition DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-problemdefinition_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-problemdefinition_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8289c4e504fd576d737fb8605d56e1dd630869cbc5c6bb8d0b2296b895a3c91
products:
  - Data 360
---
# ProblemDefinition DLO Mappings

The ProblemDefinition object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ProblemDefinition](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProblemDefinition_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the HealthConditionDefinition DMO Object
The ProblemDefinition DLO is mapped to the [HealthConditionDefinition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-healthconditiondefinitiondmo-dmo.md).


![Mapping diagram for ProblemDefinition DLO to HealthConditionDefinition DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProblemDefinition_to_HealthConditionDefinitionDmo_def_v3.svg '{"class": "image-lg"}')
* The ProblemDefinition DLO field **DataSource** maps to the HealthConditionDefinition DMO Object **DataSourceId** field.
* The ProblemDefinition DLO field **DataSourceObject** maps to the HealthConditionDefinition DMO Object **DataSourceObjectId** field.
* The ProblemDefinition DLO field **Description** maps to the HealthConditionDefinition DMO Object **Description** field.
* The ProblemDefinition DLO field **Id** maps to the HealthConditionDefinition DMO Object **Id** field.
* The ProblemDefinition DLO field **Name** maps to the HealthConditionDefinition DMO Object **NameInterfaceField** field.
* The ProblemDefinition DLO field **Type** maps to the HealthConditionDefinition DMO Object **Type** field.
