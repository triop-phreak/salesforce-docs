---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63c55c19252ecfec1ac9d9ac86d9948369f33d4da81aa100d7ed5bdb6f65e3a3
title: Interaction DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-interaction_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-interaction_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e5ca9b2f9f14c386a784d77b82fed6da0efc8fc9bf65baad0387e35bee388db
products:
  - Data 360
---
# Interaction DLO Mappings

The Interaction object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Interaction](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Interaction_obj_mappings_v2.svg '{"class": "image-lg"}')

## Mappings to the ChannelEngagement DMO Object
The Interaction DLO is mapped to the [ChannelEngagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-channelengagementdmo-dmo.md).


![Mapping diagram for Interaction DLO to ChannelEngagement DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Interaction_to_ChannelEngagementDmo_def_v2.svg '{"class": "image-lg"}')
* The Interaction DLO field **AccountId** maps to the ChannelEngagement DMO Object **AccountId** field.
* The Interaction DLO field **AccountPlanObjectiveId** maps to the ChannelEngagement DMO Object **AccountPlanObjectiveId** field.
* The Interaction DLO field **ActualEndTime** maps to the ChannelEngagement DMO Object **ActualEndDateTime** field.
* The Interaction DLO field **ActualStartTime** maps to the ChannelEngagement DMO Object **ActualStartDateTime** field.
* The Interaction DLO field **DataSource** maps to the ChannelEngagement DMO Object **DataSourceId** field.
* The Interaction DLO field **DataSourceObject** maps to the ChannelEngagement DMO Object **DataSourceObjectId** field.
* The Interaction DLO field **Description** maps to the ChannelEngagement DMO Object **Description** field.
* The Interaction DLO field **EndTime** maps to the ChannelEngagement DMO Object **EndDateTime** field.
* The Interaction DLO field **Id** maps to the ChannelEngagement DMO Object **Id** field.
* The Interaction DLO field **InteractionType** maps to the ChannelEngagement DMO Object **ChannelEngagementType** field.
* The Interaction DLO field **LastSyncedDateTime** maps to the ChannelEngagement DMO Object **LastSyncedDateTime** field.
* The Interaction DLO field **LeadId** maps to the ChannelEngagement DMO Object **LeadId** field.
* The Interaction DLO field **LocationId** maps to the ChannelEngagement DMO Object **LocationId** field.
* The Interaction DLO field **Name** maps to the ChannelEngagement DMO Object **NameInterfaceField** field.
* The Interaction DLO field **StartTime** maps to the ChannelEngagement DMO Object **StartDateTime** field.
* The Interaction DLO field **Status** maps to the ChannelEngagement DMO Object **Status** field.
* The Interaction DLO field **WorkTypeId** maps to the ChannelEngagement DMO Object **WorkTypeId** field.

## Mappings to the EngagementTopic DMO Object
The Interaction DLO is mapped to the [EngagementTopic DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-engagementtopicdmo-dmo.md).


![Mapping diagram for Interaction DLO to EngagementTopic DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Interaction_to_EngagementTopicDmo_def_v2.svg '{"class": "image-lg"}')
* The Interaction DLO field **RelatedRecordId** maps to the EngagementTopic DMO Object **RelatedToId** field.
* The Interaction DLO field **RelatedRecordId** maps to the EngagementTopic DMO Object **RelatedToObject** field.
* The Interaction DLO field **DataSource** maps to the EngagementTopic DMO Object **DataSourceId** field.
* The Interaction DLO field **DataSourceObject** maps to the EngagementTopic DMO Object **DataSourceObjectId** field.
* The Interaction DLO field **Id** maps to the EngagementTopic DMO Object **ChannelEngagementId** field.
* The Interaction DLO field **Id** maps to the EngagementTopic DMO Object **Id** field.
