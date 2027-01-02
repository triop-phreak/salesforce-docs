---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a271575519f9be35a8edda966dcad432218b56374b4452f4384181d63909abf7
title: GenAiPluginDefinition DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-genaiplugindefinition_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-genaiplugindefinition_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2f0ce9a1174cbb5eda8280ca6bcb5b1e1b0d6c618b4688235a2d13443be85bc
products:
  - Data 360
---
# GenAiPluginDefinition DLO Mappings

The GenAiPluginDefinition object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for GenAiPluginDefinition](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/GenAiPluginDefinition_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the AiAgentTopic DMO Object
The GenAiPluginDefinition DLO is mapped to the [AiAgentTopic DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-aiagenttopicdmo-dmo.md).


![Mapping diagram for GenAiPluginDefinition DLO to AiAgentTopic DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/GenAiPluginDefinition_to_AiAgentTopicDmo_def_v3.svg '{"class": "image-lg"}')
* The GenAiPluginDefinition DLO field **Id** maps to the AiAgentTopic DMO Object **Id** field.
* The GenAiPluginDefinition DLO field **DeveloperName** maps to the AiAgentTopic DMO Object **DeveloperName** field.
* The GenAiPluginDefinition DLO field **MasterLabel** maps to the AiAgentTopic DMO Object **Label** field.
* The GenAiPluginDefinition DLO field **DataSource** maps to the AiAgentTopic DMO Object **DataSourceId** field.
* The GenAiPluginDefinition DLO field **DataSourceObject** maps to the AiAgentTopic DMO Object **DataSourceObjectId** field.
* The GenAiPluginDefinition DLO field **SfdcOrganizationId** maps to the AiAgentTopic DMO Object **ExternalSourceId** field.
