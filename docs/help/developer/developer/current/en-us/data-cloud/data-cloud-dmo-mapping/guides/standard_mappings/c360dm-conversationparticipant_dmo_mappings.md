---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b2d6fbf2b9b2ac2cd81f2e024d5bbcd8638f80b6122820ebc9bbf532c4b0db8
title: ConversationParticipant DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-conversationparticipant_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-conversationparticipant_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8dc2ba51f3429f13f72afef164016a846264fcb5c59f74cbe50f0de85c8ea008
products:
  - Data 360
---
# ConversationParticipant DLO Mappings

The ConversationParticipant object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ConversationParticipant](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ConversationParticipant_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the EngagementChannelParticipant DMO Object
The ConversationParticipant DLO is mapped to the [EngagementChannelParticipant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-engagementchannelparticipantdmo-dmo.md).


![Mapping diagram for ConversationParticipant DLO to EngagementChannelParticipant DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ConversationParticipant_to_EngagementChannelParticipantDmo_def_v3.svg '{"class": "image-lg"}')
* The ConversationParticipant DLO field **DataSourceObject** maps to the EngagementChannelParticipant DMO Object **DataSourceObjectId** field.
* The ConversationParticipant DLO field **Uuid** maps to the EngagementChannelParticipant DMO Object **ExternalRecordId** field.
* The ConversationParticipant DLO field **SystemModstamp** maps to the EngagementChannelParticipant DMO Object **SystemModstamp** field.
* The ConversationParticipant DLO field **DataSource** maps to the EngagementChannelParticipant DMO Object **DataSourceId** field.
* The ConversationParticipant DLO field **LeftTime** maps to the EngagementChannelParticipant DMO Object **LeftDateTime** field.
* The ConversationParticipant DLO field **CreatedDate** maps to the EngagementChannelParticipant DMO Object **CreatedDate** field.
* The ConversationParticipant DLO field **ConversationId** maps to the EngagementChannelParticipant DMO Object **ConversationId** field.
* The ConversationParticipant DLO field **LastModifiedDate** maps to the EngagementChannelParticipant DMO Object **LastModifiedDate** field.
* The ConversationParticipant DLO field **JoinedTime** maps to the EngagementChannelParticipant DMO Object **JoinedDateTime** field.
* The ConversationParticipant DLO field **LastModifiedById** maps to the EngagementChannelParticipant DMO Object **LastModifiedById** field.
* The ConversationParticipant DLO field **ParticipantDisplayName** maps to the EngagementChannelParticipant DMO Object **ParticipantDisplayName** field.
* The ConversationParticipant DLO field **CreatedById** maps to the EngagementChannelParticipant DMO Object **CreatedById** field.
* The ConversationParticipant DLO field **Id** maps to the EngagementChannelParticipant DMO Object **Id** field.
* The ConversationParticipant DLO field **ParticipantEntityId** maps to the EngagementChannelParticipant DMO Object **ParticipantId** field.
* The ConversationParticipant DLO field **ParticipantId** maps to the EngagementChannelParticipant DMO Object **EngagementParticipantAppRoleId** field.
