---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c97a19b7ec5c16887b637dfa2e7659546f5e686dac0720376e98e4fe1becf688
title: LocationGroup DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-locationgroup_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-locationgroup_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5765e29d1e9a34b603bfde3370614a2ee4aa6aaa9e3388e9320b5bd7c1405660
products:
  - Data 360
---
# LocationGroup DLO Mappings

The LocationGroup object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for LocationGroup](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/LocationGroup_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the LocationGroup DMO Object
The LocationGroup DLO is mapped to the [LocationGroup DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-locationgroupdmo-dmo.md).


![Mapping diagram for LocationGroup DLO to LocationGroup DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/LocationGroup_to_LocationGroupDmo_def_v3.svg '{"class": "image-lg"}')
* The LocationGroup DLO field **LocationGroupName** maps to the LocationGroup DMO Object **NameInterfaceField** field.
* The LocationGroup DLO field **DataSourceObject** maps to the LocationGroup DMO Object **DataSourceObjectId** field.
* The LocationGroup DLO field **Id** maps to the LocationGroup DMO Object **Id** field.
* The LocationGroup DLO field **ShouldSyncWithOci** maps to the LocationGroup DMO Object **IsUsedForInventory** field.
* The LocationGroup DLO field **DataSource** maps to the LocationGroup DMO Object **DataSourceId** field.
* The LocationGroup DLO field **IsEnabled** maps to the LocationGroup DMO Object **IsEnabled** field.
