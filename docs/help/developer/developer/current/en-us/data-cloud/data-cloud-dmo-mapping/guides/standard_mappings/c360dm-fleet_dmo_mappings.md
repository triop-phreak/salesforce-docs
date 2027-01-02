---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29328ac1a58f98f226457cd8e0f8d504faa1f83622aa27f7c2e6b195ebb77274
title: Fleet DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-fleet_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-fleet_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f8db3780229d750f622e87c95789501a7ee05234dee2137405ff35670352609
products:
  - Data 360
---
# Fleet DLO Mappings

The Fleet object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Fleet](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Fleet_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Fleet DMO Object
The Fleet DLO is mapped to the [Fleet DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-fleetdmo-dmo.md).


![Mapping diagram for Fleet DLO to Fleet DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Fleet_to_FleetDmo_def_v3.svg '{"class": "image-lg"}')
* The Fleet DLO field **ActiveAssetCount** maps to the Fleet DMO Object **ActiveAssetCount** field.
* The Fleet DLO field **CurrentOwnerId** maps to the Fleet DMO Object **CurrentOwnerAccountId** field.
* The Fleet DLO field **DataSource** maps to the Fleet DMO Object **DataSourceId** field.
* The Fleet DLO field **DataSourceObject** maps to the Fleet DMO Object **DataSourceObjectId** field.
* The Fleet DLO field **Id** maps to the Fleet DMO Object **Id** field.
* The Fleet DLO field **Name** maps to the Fleet DMO Object **FleetName** field.
* The Fleet DLO field **LocationId** maps to the Fleet DMO Object **LocationId** field.
* The Fleet DLO field **ParentFleetId** maps to the Fleet DMO Object **ParentFleetId** field.
* The Fleet DLO field **Status** maps to the Fleet DMO Object **Status** field.
* The Fleet DLO field **Type** maps to the Fleet DMO Object **Type** field.
* The Fleet DLO field **Effective_Start_Date** maps to the Fleet DMO Object **EffectiveStartDate** field.
* The Fleet DLO field **Effective_End_Date** maps to the Fleet DMO Object **EffectiveEndDate** field.
