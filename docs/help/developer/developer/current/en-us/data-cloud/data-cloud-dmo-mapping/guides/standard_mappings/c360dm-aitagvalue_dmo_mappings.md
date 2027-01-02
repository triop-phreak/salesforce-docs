---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 642a2d010194bb31a3bc0295d5cf5fbf35fab150d929b499be9b0cfe8bc207f3
title: AiTagValue DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-aitagvalue_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-aitagvalue_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 090755ac4e403d5e6024cece2ac2c80a773d5a9700f8e2e7ff4e1f6f31271784
products:
  - Data 360
---
# AiTagValue DLO Mappings

The AiTagValue object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for AiTagValue](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AiTagValue_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the AiAgentTag DMO Object
The AiTagValue DLO is mapped to the [AiAgentTag DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-aiagenttagdmo-dmo.md).


![Mapping diagram for AiTagValue DLO to AiAgentTag DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AiTagValue_to_AiAgentTagDmo_def_v3.svg '{"class": "image-lg"}')
* The AiTagValue DLO field **PrimaryAiTagDefinitionId** maps to the AiAgentTag DMO Object **AiAgentTagDefinitionId** field.
* The AiTagValue DLO field **Id** maps to the AiAgentTag DMO Object **Id** field.
* The AiTagValue DLO field **CreatedDate** maps to the AiAgentTag DMO Object **CreatedDate** field.
* The AiTagValue DLO field **Description** maps to the AiAgentTag DMO Object **Description** field.
* The AiTagValue DLO field **IsActiveTransformed** maps to the AiAgentTag DMO Object **IsActive** field.
* The AiTagValue DLO field **Order** maps to the AiAgentTag DMO Object **OrderNumber** field.
* The AiTagValue DLO field **Value** maps to the AiAgentTag DMO Object **Value** field.
* The AiTagValue DLO field **DataSource** maps to the AiAgentTag DMO Object **DataSourceId** field.
* The AiTagValue DLO field **DataSourceObject** maps to the AiAgentTag DMO Object **DataSourceObjectId** field.
* The AiTagValue DLO field **SfdcOrganizationId** maps to the AiAgentTag DMO Object **ExternalSourceId** field.
* The AiTagValue DLO field **IsFallbackTransformed** maps to the AiAgentTag DMO Object **IsFallback** field.
