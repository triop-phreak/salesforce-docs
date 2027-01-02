---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1d0e257d5c5df2725029239e5f53473dac10e7823568e35981b4e4a87a98628
title: BotDefinition DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-botdefinition_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-botdefinition_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1fffa50679be875668c6fc0d966337b1aeaafbc83009dc2d46c7684e1af44e5
products:
  - Data 360
---
# BotDefinition DLO Mappings

The BotDefinition object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for BotDefinition](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/BotDefinition_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Bot DMO Object
The BotDefinition DLO is mapped to the [Bot DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-botdmo-dmo.md).


![Mapping diagram for BotDefinition DLO to Bot DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/BotDefinition_to_BotDmo_def_v3.svg '{"class": "image-lg"}')
* The BotDefinition DLO field **Id** maps to the Bot DMO Object **Id** field.
* The BotDefinition DLO field **AgentType** maps to the Bot DMO Object **AgentType** field.
* The BotDefinition DLO field **MasterLabel** maps to the Bot DMO Object **Label** field.
* The BotDefinition DLO field **DeveloperName** maps to the Bot DMO Object **DeveloperName** field.
* The BotDefinition DLO field **DataSource** maps to the Bot DMO Object **DataSourceId** field.
* The BotDefinition DLO field **DataSourceObject** maps to the Bot DMO Object **DataSourceObjectId** field.
* The BotDefinition DLO field **SfdcOrganizationId** maps to the Bot DMO Object **ExternalSourceId** field.
