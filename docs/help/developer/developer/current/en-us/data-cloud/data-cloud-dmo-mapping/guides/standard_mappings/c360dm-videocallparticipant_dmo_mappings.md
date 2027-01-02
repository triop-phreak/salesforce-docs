---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00c7e2755b8355b15d352ada6b5126eccda13341844e7669b812e33609a8a129
title: VideoCallParticipant DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-videocallparticipant_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-videocallparticipant_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e00b305a76dbdfbf8af8fdee742c3440eecdd0909cbdd8470020acca1dc32a94
products:
  - Data 360
---
# VideoCallParticipant DLO Mappings

The VideoCallParticipant object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for VideoCallParticipant](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/VideoCallParticipant_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ActivityParticipant DMO Object
The VideoCallParticipant DLO is mapped to the [ActivityParticipant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-activityparticipantdmo-dmo.md).


![Mapping diagram for VideoCallParticipant DLO to ActivityParticipant DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/VideoCallParticipant_to_ActivityParticipantDmo_def_v3.svg '{"class": "image-lg"}')
* The VideoCallParticipant DLO field **DataSource** maps to the ActivityParticipant DMO Object **DataSourceId** field.
* The VideoCallParticipant DLO field **DataSourceObject** maps to the ActivityParticipant DMO Object **DataSourceObjectId** field.
* The VideoCallParticipant DLO field **ActivityObject** maps to the ActivityParticipant DMO Object **ActivityObject** field.
* The VideoCallParticipant DLO field **RelatedPersonId** maps to the ActivityParticipant DMO Object **ParticipantId** field.
* The VideoCallParticipant DLO field **Id** maps to the ActivityParticipant DMO Object **Id** field.
* The VideoCallParticipant DLO field **VideoCallId** maps to the ActivityParticipant DMO Object **ActivityId** field.

## Mappings to the EngagementChannelParticipant DMO Object
The VideoCallParticipant DLO is mapped to the [EngagementChannelParticipant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-engagementchannelparticipantdmo-dmo.md).


![Mapping diagram for VideoCallParticipant DLO to EngagementChannelParticipant DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/VideoCallParticipant_to_EngagementChannelParticipantDmo_def_v2.svg '{"class": "image-lg"}')
* The VideoCallParticipant DLO field **CreatedDate** maps to the EngagementChannelParticipant DMO Object **CreatedDate** field.
* The VideoCallParticipant DLO field **DataSource** maps to the EngagementChannelParticipant DMO Object **DataSourceId** field.
* The VideoCallParticipant DLO field **DataSourceObject** maps to the EngagementChannelParticipant DMO Object **DataSourceObjectId** field.
* The VideoCallParticipant DLO field **Id** maps to the EngagementChannelParticipant DMO Object **Id** field.
* The VideoCallParticipant DLO field **LastModifiedDate** maps to the EngagementChannelParticipant DMO Object **LastModifiedDate** field.
* The VideoCallParticipant DLO field **Name** maps to the EngagementChannelParticipant DMO Object **ParticipantDisplayName** field.
* The VideoCallParticipant DLO field **ParticipantType** maps to the EngagementChannelParticipant DMO Object **ParticipantType** field.
* The VideoCallParticipant DLO field **RelatedPersonId** maps to the EngagementChannelParticipant DMO Object **ParticipantId** field.
* The VideoCallParticipant DLO field **VideoCallId** maps to the EngagementChannelParticipant DMO Object **ConversationId** field.
