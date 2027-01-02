---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e661fbbb4c005b25b737d9e82517621dc5a178b2b38b298d3b25b2e66d4f09e
title: MessagingSession DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-messagingsession_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-messagingsession_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02f790326fc1c6d80e0b4a659d2f68143918ac1ad87a2f03be8bdf3d7c03c800
products:
  - Data 360
---
# MessagingSession DLO Mappings

The MessagingSession object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for MessagingSession](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MessagingSession_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the MessagingSession DMO Object
The MessagingSession DLO is mapped to the [MessagingSession DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-messagingsessiondmo-dmo.md).


![Mapping diagram for MessagingSession DLO to MessagingSession DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MessagingSession_to_MessagingSessionDmo_def_v3.svg '{"class": "image-lg"}')
* The MessagingSession DLO field **AcceptTime** maps to the MessagingSession DMO Object **AcceptedDateTime** field.
* The MessagingSession DLO field **ChannelIntent** maps to the MessagingSession DMO Object **EngmtChannelIntentDescription** field.
* The MessagingSession DLO field **ChannelType** maps to the MessagingSession DMO Object **EngagementChannelType** field.
* The MessagingSession DLO field **ConversationId** maps to the MessagingSession DMO Object **ConversationId** field.
* The MessagingSession DLO field **DataSource** maps to the MessagingSession DMO Object **DataSourceId** field.
* The MessagingSession DLO field **DataSourceObject** maps to the MessagingSession DMO Object **DataSourceObjectId** field.
* The MessagingSession DLO field **EndTime** maps to the MessagingSession DMO Object **MessagingSessionEndTime** field.
* The MessagingSession DLO field **Id** maps to the MessagingSession DMO Object **Id** field.
* The MessagingSession DLO field **LastReferencedDate** maps to the MessagingSession DMO Object **LastReferencedDateTime** field.
* The MessagingSession DLO field **LastViewedDate** maps to the MessagingSession DMO Object **LastViewedDateTime** field.
* The MessagingSession DLO field **MessagingChannelId** maps to the MessagingSession DMO Object **EngagementChannelId** field.
* The MessagingSession DLO field **Origin** maps to the MessagingSession DMO Object **Origin** field.
* The MessagingSession DLO field **OwnerId** maps to the MessagingSession DMO Object **OwnerId** field.
* The MessagingSession DLO field **PreviewDetails** maps to the MessagingSession DMO Object **PreviewDetailsText** field.
* The MessagingSession DLO field **StartTime** maps to the MessagingSession DMO Object **MessagingSessionStartTime** field.
* The MessagingSession DLO field **Status** maps to the MessagingSession DMO Object **MessagingSessionStatus** field.
* The MessagingSession DLO field **AgentType** maps to the MessagingSession DMO Object **AgentType** field.
