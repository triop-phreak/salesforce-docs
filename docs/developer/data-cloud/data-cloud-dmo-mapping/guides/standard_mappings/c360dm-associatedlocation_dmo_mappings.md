---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e0061b3ddb18e25f6ac1155d22443a1dac04328c2771c09517694f1ce6eb3af
title: AssociatedLocation DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-associatedlocation_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-associatedlocation_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cdf0499b03784c3ef6828422661c7eb5de72123b9e254f379dd8f33ac5a511cc
products:
  - Data 360
---
# AssociatedLocation DLO Mappings

The AssociatedLocation object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for AssociatedLocation](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AssociatedLocation_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the AccountLocation DMO Object
The AssociatedLocation DLO is mapped to the [AccountLocation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-accountlocationdmo-dmo.md).


![Mapping diagram for AssociatedLocation DLO to AccountLocation DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AssociatedLocation_to_AccountLocationDmo_def_v3.svg '{"class": "image-lg"}')
* The AssociatedLocation DLO field **AssociatedLocationNumber** maps to the AccountLocation DMO Object **LocationName** field.
* The AssociatedLocation DLO field **ParentRecordId** maps to the AccountLocation DMO Object **AccountId** field.
* The AssociatedLocation DLO field **LocationId** maps to the AccountLocation DMO Object **LocationId** field.
* The AssociatedLocation DLO field **DataSource** maps to the AccountLocation DMO Object **DataSourceId** field.
* The AssociatedLocation DLO field **DataSourceObject** maps to the AccountLocation DMO Object **DataSourceObjectId** field.
* The AssociatedLocation DLO field **Id** maps to the AccountLocation DMO Object **Id** field.
* The AssociatedLocation DLO field **ActiveFrom** maps to the AccountLocation DMO Object **EffectiveStartDateTime** field.
* The AssociatedLocation DLO field **ActiveTo** maps to the AccountLocation DMO Object **EffectiveEndDateTime** field.
* The AssociatedLocation DLO field **Type** maps to the AccountLocation DMO Object **LocationSupplyType** field.
* The AssociatedLocation DLO field **CageCode** maps to the AccountLocation DMO Object **CageCode** field.
