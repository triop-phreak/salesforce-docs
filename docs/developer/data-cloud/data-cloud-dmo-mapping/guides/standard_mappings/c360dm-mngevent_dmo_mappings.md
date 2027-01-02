---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 733650026f5169d459c917f559ac7786e1868e0cd7e8cd3f0519eee72b46efde
title: MngEvent DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-mngevent_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-mngevent_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bc8ad6d96e9616a9300f274ac330d1c23d5ee7428bd4224956db149e79eed47
products:
  - Data 360
---
# MngEvent DLO Mappings

The MngEvent object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for MngEvent](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MngEvent_obj_mappings_v2.svg '{"class": "image-lg"}')

## Mappings to the ManagedEvent DMO Object
The MngEvent DLO is mapped to the [ManagedEvent DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-managedeventdmo-dmo.md).


![Mapping diagram for MngEvent DLO to ManagedEvent DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MngEvent_to_ManagedEventDmo_def_v2.svg '{"class": "image-lg"}')
* The MngEvent DLO field **Id** maps to the ManagedEvent DMO Object **Id** field.
* The MngEvent DLO field **DataSource** maps to the ManagedEvent DMO Object **DataSourceId** field.
* The MngEvent DLO field **DataSourceObject** maps to the ManagedEvent DMO Object **DataSourceObjectId** field.
* The MngEvent DLO field **Description** maps to the ManagedEvent DMO Object **Description** field.
* The MngEvent DLO field **EndDateTime** maps to the ManagedEvent DMO Object **EndDateTime** field.
* The MngEvent DLO field **EstimatedParticipantCount** maps to the ManagedEvent DMO Object **EstimatedParticipantCount** field.
* The MngEvent DLO field **StartDateTime** maps to the ManagedEvent DMO Object **StartDateTime** field.
* The MngEvent DLO field **Name** maps to the ManagedEvent DMO Object **NameInterfaceField** field.
* The MngEvent DLO field **Url** maps to the ManagedEvent DMO Object **EventUrl** field.
* The MngEvent DLO field **Mode** maps to the ManagedEvent DMO Object **ManagedEventMode** field.
* The MngEvent DLO field **Status** maps to the ManagedEvent DMO Object **ManagedEventStatus** field.
* The MngEvent DLO field **LocationId** maps to the ManagedEvent DMO Object **LocationId** field.
* The MngEvent DLO field **MngEventTypeId** maps to the ManagedEvent DMO Object **ManagedEventTypeId** field.
