---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9764f088037628b45adc0cefb6004413167f7420481b0829901fa4534ec318c9
title: ProductRequestLineItem DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-productrequestlineitem_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-productrequestlineitem_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 844f674feb69858fc6ed897d48b08977e024358c355106730eff25dff276ecd9
products:
  - Data 360
---
# ProductRequestLineItem DLO Mappings

The ProductRequestLineItem object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ProductRequestLineItem](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProductRequestLineItem_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the InventoryRequestItem DMO Object
The ProductRequestLineItem DLO is mapped to the [InventoryRequestItem DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-inventoryrequestitemdmo-dmo.md).


![Mapping diagram for ProductRequestLineItem DLO to InventoryRequestItem DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProductRequestLineItem_to_InventoryRequestItemDmo_def_v3.svg '{"class": "image-lg"}')
* The ProductRequestLineItem DLO field **ShipToStreet** maps to the InventoryRequestItem DMO Object **ShipToAddressId** field.
* The ProductRequestLineItem DLO field **NeedByDate** maps to the InventoryRequestItem DMO Object **NeedByDateTime** field.
* The ProductRequestLineItem DLO field **QuantityRequested** maps to the InventoryRequestItem DMO Object **RequestedQuantity** field.
* The ProductRequestLineItem DLO field **QuantityUnitOfMeasure** maps to the InventoryRequestItem DMO Object **QuantityUom** field.
* The ProductRequestLineItem DLO field **WorkOrderId** maps to the InventoryRequestItem DMO Object **WorkOrderId** field.
* The ProductRequestLineItem DLO field **ShipmentType** maps to the InventoryRequestItem DMO Object **ShipmentType** field.
* The ProductRequestLineItem DLO field **Id** maps to the InventoryRequestItem DMO Object **Id** field.
* The ProductRequestLineItem DLO field **ParentId** maps to the InventoryRequestItem DMO Object **InventoryRequestId** field.
* The ProductRequestLineItem DLO field **AccountId** maps to the InventoryRequestItem DMO Object **AccountId** field.
* The ProductRequestLineItem DLO field **CreatedById** maps to the InventoryRequestItem DMO Object **CreatedById** field.
* The ProductRequestLineItem DLO field **Description** maps to the InventoryRequestItem DMO Object **Description** field.
* The ProductRequestLineItem DLO field **CreatedDate** maps to the InventoryRequestItem DMO Object **CreatedDate** field.
* The ProductRequestLineItem DLO field **DestinationLocationId** maps to the InventoryRequestItem DMO Object **DestinationLocationId** field.
* The ProductRequestLineItem DLO field **DataSourceObject** maps to the InventoryRequestItem DMO Object **DataSourceObjectId** field.
* The ProductRequestLineItem DLO field **CaseId** maps to the InventoryRequestItem DMO Object **CaseId** field.
* The ProductRequestLineItem DLO field **ProductRequestLineItemNumber** maps to the InventoryRequestItem DMO Object **InventoryRequestItemNumber** field.
* The ProductRequestLineItem DLO field **ShipToLongitude** maps to the InventoryRequestItem DMO Object **ShipToLongitude** field.
* The ProductRequestLineItem DLO field **LastModifiedById** maps to the InventoryRequestItem DMO Object **LastModifiedById** field.
* The ProductRequestLineItem DLO field **SourceLocationId** maps to the InventoryRequestItem DMO Object **SourceLocationId** field.
* The ProductRequestLineItem DLO field **Status** maps to the InventoryRequestItem DMO Object **InventoryRequestItemStatus** field.
* The ProductRequestLineItem DLO field **DataSource** maps to the InventoryRequestItem DMO Object **DataSourceId** field.
* The ProductRequestLineItem DLO field **Product2Id** maps to the InventoryRequestItem DMO Object **ProductId** field.
* The ProductRequestLineItem DLO field **WorkOrderLineItemId** maps to the InventoryRequestItem DMO Object **WorkOrderItemId** field.
* The ProductRequestLineItem DLO field **LastModifiedDate** maps to the InventoryRequestItem DMO Object **LastModifiedDate** field.
* The ProductRequestLineItem DLO field **ShipToLatitude** maps to the InventoryRequestItem DMO Object **ShipToLatitude** field.
* The ProductRequestLineItem DLO field **ShipToGeocodeAccuracy** maps to the InventoryRequestItem DMO Object **ShipToGeocodeAccuracyType** field.
