---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37079ed2e570e67da891783dcf58d7b8f464cf9d877a1f7582a2c9a41b4d6499
title: SerializedProduct DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-serializedproduct_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-serializedproduct_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 844e72368ae7c04924b33d448691aaaa318fd096edf9e56ce3eb67e5dd56aba1
products:
  - Data 360
---
# SerializedProduct DLO Mappings

The SerializedProduct object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for SerializedProduct](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/SerializedProduct_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the InventorySerializedProduct DMO Object
The SerializedProduct DLO is mapped to the [InventorySerializedProduct DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-inventoryserializedproductdmo-dmo.md).


![Mapping diagram for SerializedProduct DLO to InventorySerializedProduct DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/SerializedProduct_to_InventorySerializedProductDmo_def_v3.svg '{"class": "image-lg"}')
* The SerializedProduct DLO field **Product2Id** maps to the InventorySerializedProduct DMO Object **ProductId** field.
* The SerializedProduct DLO field **ProductItemId** maps to the InventorySerializedProduct DMO Object **ProductItemId** field.
* The SerializedProduct DLO field **SerialNumber** maps to the InventorySerializedProduct DMO Object **SerialNumber** field.
* The SerializedProduct DLO field **CreatedDate** maps to the InventorySerializedProduct DMO Object **CreatedDate** field.
* The SerializedProduct DLO field **DataSource** maps to the InventorySerializedProduct DMO Object **DataSourceId** field.
* The SerializedProduct DLO field **DataSourceObject** maps to the InventorySerializedProduct DMO Object **DataSourceObjectId** field.
* The SerializedProduct DLO field **Id** maps to the InventorySerializedProduct DMO Object **Id** field.
* The SerializedProduct DLO field **OwnerId** maps to the InventorySerializedProduct DMO Object **OwnerId** field.
* The SerializedProduct DLO field **Name** maps to the InventorySerializedProduct DMO Object **SerializedProductName** field.
