---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04ced2312ec228dd081d09ae83e974a81979d98d23e0d13f606a2cd613cd4b89
title: AssetAction DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-assetaction_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-assetaction_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8117610239b6080c49ad242547305f94cc66a10949cd3fd237604696ec694eac
products:
  - Data 360
---
# AssetAction DLO Mappings

The AssetAction object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for AssetAction](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AssetAction_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the AssetSalesAction DMO Object
The AssetAction DLO is mapped to the [AssetSalesAction DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-assetsalesactiondmo-dmo.md).


![Mapping diagram for AssetAction DLO to AssetSalesAction DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AssetAction_to_AssetSalesActionDmo_def_v3.svg '{"class": "image-lg"}')
* The AssetAction DLO field **ActionDate** maps to the AssetSalesAction DMO Object **ActionDateTime** field.
* The AssetAction DLO field **Amount** maps to the AssetSalesAction DMO Object **Amount** field.
* The AssetAction DLO field **AssetActionNumber** maps to the AssetSalesAction DMO Object **NameInterfaceField** field.
* The AssetAction DLO field **AssetId** maps to the AssetSalesAction DMO Object **AssetId** field.
* The AssetAction DLO field **CategoryEnum** maps to the AssetSalesAction DMO Object **AssetActionCategory** field.
* The AssetAction DLO field **DataSource** maps to the AssetSalesAction DMO Object **DataSourceId** field.
* The AssetAction DLO field **DataSourceObject** maps to the AssetSalesAction DMO Object **DataSourceObjectId** field.
* The AssetAction DLO field **Id** maps to the AssetSalesAction DMO Object **Id** field.
* The AssetAction DLO field **MrrChange** maps to the AssetSalesAction DMO Object **MonthlyRecurringRevenueChangeAmount** field.
* The AssetAction DLO field **ProductAmountChange** maps to the AssetSalesAction DMO Object **AssetPriceChangeAmount** field.
* The AssetAction DLO field **QuantityChange** maps to the AssetSalesAction DMO Object **AssetChangeQuantity** field.
* The AssetAction DLO field **Type** maps to the AssetSalesAction DMO Object **AssetActionType** field.
