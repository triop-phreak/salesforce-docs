---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f40e1cb2bac94705e47330b5859d453a73b07e2b91b5ca3c1b660bb6c2ff99e0
title: Conversation DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-conversation_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-conversation_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ded36a0c8034f12a55d4b24032ed2adb748bf822bac6be35e22b35fd42dbf741
products:
  - Data 360
---
# Conversation DLO Mappings

The Conversation object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Conversation](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Conversation_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Conversation DMO Object
The Conversation DLO is mapped to the [Conversation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-conversationdmo-dmo.md).


![Mapping diagram for Conversation DLO to Conversation DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Conversation_to_ConversationDmo_def_v3.svg '{"class": "image-lg"}')
* The Conversation DLO field **DataSource** maps to the Conversation DMO Object **DataSourceId** field.
* The Conversation DLO field **LastModifiedById** maps to the Conversation DMO Object **LastModifiedById** field.
* The Conversation DLO field **CreatedById** maps to the Conversation DMO Object **CreatedById** field.
* The Conversation DLO field **ConversationIdentifier** maps to the Conversation DMO Object **ExternalRecordId** field.
* The Conversation DLO field **DataSourceObject** maps to the Conversation DMO Object **DataSourceObjectId** field.
* The Conversation DLO field **CreatedDate** maps to the Conversation DMO Object **CreatedDate** field.
* The Conversation DLO field **LastModifiedDate** maps to the Conversation DMO Object **LastModifiedDate** field.
* The Conversation DLO field **Id** maps to the Conversation DMO Object **Id** field.
* The Conversation DLO field **StartTime** maps to the Conversation DMO Object **StartDateTime** field.
* The Conversation DLO field **SystemModstamp** maps to the Conversation DMO Object **SystemModstamp** field.
* The Conversation DLO field **EndTime** maps to the Conversation DMO Object **EndDateTime** field.
