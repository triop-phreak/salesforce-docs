---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f0e8a8b1b131e3b627c0d187e9668e423e8abbe89a16b17503ca6ab585e7e79
title: MessagingChannelUsage DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-messagingchannelusage_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-messagingchannelusage_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15b5f4b67ba17a7fc3936bb1de71cb70bcb92b3596f157c25fc380e3edd9eed1
products:
  - Data 360
---
# MessagingChannelUsage DLO Mappings

The MessagingChannelUsage object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for MessagingChannelUsage](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MessagingChannelUsage_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the EngagementChannelUsage DMO Object
The MessagingChannelUsage DLO is mapped to the [EngagementChannelUsage DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-engagementchannelusagedmo-dmo.md).


![Mapping diagram for MessagingChannelUsage DLO to EngagementChannelUsage DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MessagingChannelUsage_to_EngagementChannelUsageDmo_def_v3.svg '{"class": "image-lg"}')
* The MessagingChannelUsage DLO field **ConsentType** maps to the EngagementChannelUsage DMO Object **ConsentType** field.
* The MessagingChannelUsage DLO field **DataSource** maps to the EngagementChannelUsage DMO Object **DataSourceId** field.
* The MessagingChannelUsage DLO field **DataSourceObject** maps to the EngagementChannelUsage DMO Object **DataSourceObjectId** field.
* The MessagingChannelUsage DLO field **DeploymentStatus** maps to the EngagementChannelUsage DMO Object **DeploymentStatus** field.
* The MessagingChannelUsage DLO field **DeploymentType** maps to the EngagementChannelUsage DMO Object **DeploymentType** field.
* The MessagingChannelUsage DLO field **ErrorReason** maps to the EngagementChannelUsage DMO Object **ErrorReasonType** field.
* The MessagingChannelUsage DLO field **Id** maps to the EngagementChannelUsage DMO Object **Id** field.
* The MessagingChannelUsage DLO field **MessagingChannelId** maps to the EngagementChannelUsage DMO Object **EngagementChannelId** field.
