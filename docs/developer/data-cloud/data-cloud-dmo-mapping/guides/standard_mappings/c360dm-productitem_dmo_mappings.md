---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d33a49e21f618ab53f7602896c8fefc4b5aa18a9afcbbe16a81b00c2fda649f6
title: ProductItem DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-productitem_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-productitem_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6889dee5d2bb7a089a0140a05d96ac7347c8975357b23c3e249c3178fd550782
products:
  - Data 360
---
# ProductItem DLO Mappings

The ProductItem object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ProductItem](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProductItem_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the LocationProductInventory DMO Object
The ProductItem DLO is mapped to the [LocationProductInventory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-locationproductinventorydmo-dmo.md).


![Mapping diagram for ProductItem DLO to LocationProductInventory DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProductItem_to_LocationProductInventoryDmo_def_v3.svg '{"class": "image-lg"}')
* The ProductItem DLO field **SerialNumber** maps to the LocationProductInventory DMO Object **SerialNumber** field.
* The ProductItem DLO field **OwnerId** maps to the LocationProductInventory DMO Object **OwnerId** field.
* The ProductItem DLO field **Product2Id** maps to the LocationProductInventory DMO Object **ProductId** field.
* The ProductItem DLO field **QuantityOnHand** maps to the LocationProductInventory DMO Object **OnHandQuantity** field.
* The ProductItem DLO field **LocationId** maps to the LocationProductInventory DMO Object **InventoryLocationId** field.
* The ProductItem DLO field **ProductName** maps to the LocationProductInventory DMO Object **NameInterfaceField** field.
* The ProductItem DLO field **Id** maps to the LocationProductInventory DMO Object **Id** field.
* The ProductItem DLO field **ProductItemNumber** maps to the LocationProductInventory DMO Object **InventoryItemNumber** field.
* The ProductItem DLO field **DataSourceObject** maps to the LocationProductInventory DMO Object **DataSourceObjectId** field.
* The ProductItem DLO field **CreatedById** maps to the LocationProductInventory DMO Object **CreatedById** field.
* The ProductItem DLO field **LastModifiedById** maps to the LocationProductInventory DMO Object **LastModifiedById** field.
* The ProductItem DLO field **QuantityUnitOfMeasure** maps to the LocationProductInventory DMO Object **QuantityUom** field.
* The ProductItem DLO field **DataSource** maps to the LocationProductInventory DMO Object **DataSourceId** field.
* The ProductItem DLO field **LastModifiedDate** maps to the LocationProductInventory DMO Object **LastModifiedDate** field.
* The ProductItem DLO field **CreatedDate** maps to the LocationProductInventory DMO Object **CreatedDate** field.

## Mappings to the Product DMO Object
The ProductItem DLO is mapped to the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-productdmo-dmo.md).


![Mapping diagram for ProductItem DLO to Product DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProductItem_to_ProductDmo_def_v3.svg '{"class": "image-lg"}')
* The ProductItem DLO field **IsProduct2Serialized** maps to the Product DMO Object **IsSerialized** field.
