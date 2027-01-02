---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4853b2b1cf1af232ccccc9d73639c234e98574d470679a5b39e02e1f52e2d130
title: InteractionAttendee DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-interactionattendee_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-interactionattendee_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 484ab6f5e6d28ef9e96d078a41ef532376e125c2e5611a29dc1550e644b3f022
products:
  - Data 360
---
# InteractionAttendee DLO Mappings

The InteractionAttendee object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for InteractionAttendee](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/InteractionAttendee_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the EngagementChannelParticipant DMO Object
The InteractionAttendee DLO is mapped to the [EngagementChannelParticipant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-engagementchannelparticipantdmo-dmo.md).


![Mapping diagram for InteractionAttendee DLO to EngagementChannelParticipant DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/InteractionAttendee_to_EngagementChannelParticipantDmo_def_v3.svg '{"class": "image-lg"}')
* The InteractionAttendee DLO field **AttendeeResponse** maps to the EngagementChannelParticipant DMO Object **ParticipantResponse** field.
* The InteractionAttendee DLO field **AttendeeType** maps to the EngagementChannelParticipant DMO Object **ParticipantType** field.
* The InteractionAttendee DLO field **CreatedDate** maps to the EngagementChannelParticipant DMO Object **CreatedDate** field.
* The InteractionAttendee DLO field **DataSource** maps to the EngagementChannelParticipant DMO Object **DataSourceId** field.
* The InteractionAttendee DLO field **DataSourceObject** maps to the EngagementChannelParticipant DMO Object **DataSourceObjectId** field.
* The InteractionAttendee DLO field **Id** maps to the EngagementChannelParticipant DMO Object **Id** field.
* The InteractionAttendee DLO field **InteractionId** maps to the EngagementChannelParticipant DMO Object **ChannelEngagementId** field.
* The InteractionAttendee DLO field **InteractionId** maps to the EngagementChannelParticipant DMO Object **ParticipantId** field.
* The InteractionAttendee DLO field **LastModifiedDate** maps to the EngagementChannelParticipant DMO Object **LastModifiedDate** field.
* The InteractionAttendee DLO field **LastSyncedDateTime** maps to the EngagementChannelParticipant DMO Object **LastSyncedDateTime** field.
* The InteractionAttendee DLO field **Mapped_Is_Organizer** maps to the EngagementChannelParticipant DMO Object **IsOrganizer** field.
