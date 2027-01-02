---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b75f33acd10d2afee8a570de88f7c6f4b33d81077775add853d5d43935b85b08
title: GenAiFunctionDefinition DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-genaifunctiondefinition_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-genaifunctiondefinition_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2edc7548040e743ded0b07b090de43f1f11746b3e7b75ffc46d605cc8e99cb24
products:
  - Data 360
---
# GenAiFunctionDefinition DLO Mappings

The GenAiFunctionDefinition object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for GenAiFunctionDefinition](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/GenAiFunctionDefinition_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the AiAgentAction DMO Object
The GenAiFunctionDefinition DLO is mapped to the [AiAgentAction DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-aiagentactiondmo-dmo.md).


![Mapping diagram for GenAiFunctionDefinition DLO to AiAgentAction DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/GenAiFunctionDefinition_to_AiAgentActionDmo_def_v3.svg '{"class": "image-lg"}')
* The GenAiFunctionDefinition DLO field **Id** maps to the AiAgentAction DMO Object **Id** field.
* The GenAiFunctionDefinition DLO field **DeveloperName** maps to the AiAgentAction DMO Object **DeveloperName** field.
* The GenAiFunctionDefinition DLO field **MasterLabel** maps to the AiAgentAction DMO Object **Label** field.
* The GenAiFunctionDefinition DLO field **DataSource** maps to the AiAgentAction DMO Object **DataSourceId** field.
* The GenAiFunctionDefinition DLO field **DataSourceObject** maps to the AiAgentAction DMO Object **DataSourceObjectId** field.
* The GenAiFunctionDefinition DLO field **SfdcOrganizationId** maps to the AiAgentAction DMO Object **ExternalSourceId** field.
