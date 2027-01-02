---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9843a16d44b1febc373f34416df99d4346dcd311f3d6364bc924d73c5ec7e097
title: MessagingChannel DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-messagingchannel_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-messagingchannel_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33957c7bc4918e6660ecb138f3933a31c3df5fd9026007212c026815734882c2
products:
  - Data 360
---
# MessagingChannel DLO Mappings

The MessagingChannel object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for MessagingChannel](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MessagingChannel_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the EngagementChannel DMO Object
The MessagingChannel DLO is mapped to the [EngagementChannel DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-engagementchanneldmo-dmo.md).


![Mapping diagram for MessagingChannel DLO to EngagementChannel DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MessagingChannel_to_EngagementChannelDmo_def_v3.svg '{"class": "image-lg"}')
* The MessagingChannel DLO field **ConsentType** maps to the EngagementChannel DMO Object **ConsentType** field.
* The MessagingChannel DLO field **DataSource** maps to the EngagementChannel DMO Object **DataSourceId** field.
* The MessagingChannel DLO field **DataSourceObject** maps to the EngagementChannel DMO Object **DataSourceObjectId** field.
* The MessagingChannel DLO field **Id** maps to the EngagementChannel DMO Object **Id** field.
* The MessagingChannel DLO field **MasterLabel** maps to the EngagementChannel DMO Object **NameInterfaceField** field.
* The MessagingChannel DLO field **MessagingPlatformKey** maps to the EngagementChannel DMO Object **SenderCode** field.
