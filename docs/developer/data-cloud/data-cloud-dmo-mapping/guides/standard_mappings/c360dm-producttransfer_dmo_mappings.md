---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6aa7cd08304798b36cefaa4532d8cad3100e0794141aca7dc210f2ac68166ca
title: ProductTransfer DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-producttransfer_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-producttransfer_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac6ad7aa4879eb35d62e2d2106e84334b035572dc5c71d3fdc7e2ba058711466
products:
  - Data 360
---
# ProductTransfer DLO Mappings

The ProductTransfer object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ProductTransfer](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProductTransfer_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the InventoryTransfer DMO Object
The ProductTransfer DLO is mapped to the [InventoryTransfer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-inventorytransferdmo-dmo.md).


![Mapping diagram for ProductTransfer DLO to InventoryTransfer DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProductTransfer_to_InventoryTransferDmo_def_v3.svg '{"class": "image-lg"}')
* The ProductTransfer DLO field **Status** maps to the InventoryTransfer DMO Object **InventoryTransferStatus** field.
* The ProductTransfer DLO field **ReceivedById** maps to the InventoryTransfer DMO Object **ReceivedById** field.
* The ProductTransfer DLO field **LastModifiedDate** maps to the InventoryTransfer DMO Object **LastModifiedDate** field.
* The ProductTransfer DLO field **Id** maps to the InventoryTransfer DMO Object **Id** field.
* The ProductTransfer DLO field **IsReceived** maps to the InventoryTransfer DMO Object **IsReceived** field.
* The ProductTransfer DLO field **ShipmentTrackingUrl** maps to the InventoryTransfer DMO Object **ShipmentTrackingUrl** field.
* The ProductTransfer DLO field **ShipmentExpectedDeliveryDate** maps to the InventoryTransfer DMO Object **ShipmentExpectedDlvrDateTime** field.
* The ProductTransfer DLO field **QuantityUnitOfMeasure** maps to the InventoryTransfer DMO Object **QuantityUom** field.
* The ProductTransfer DLO field **ProductRequestLineItemId** maps to the InventoryTransfer DMO Object **InventoryRequestItemId** field.
* The ProductTransfer DLO field **LastModifiedById** maps to the InventoryTransfer DMO Object **LastModifiedById** field.
* The ProductTransfer DLO field **CreatedDate** maps to the InventoryTransfer DMO Object **CreatedDate** field.
* The ProductTransfer DLO field **DataSource** maps to the InventoryTransfer DMO Object **DataSourceId** field.
* The ProductTransfer DLO field **Product2Id** maps to the InventoryTransfer DMO Object **ProductId** field.
* The ProductTransfer DLO field **IsSent** maps to the InventoryTransfer DMO Object **IsSent** field.
* The ProductTransfer DLO field **ShipmentStatus** maps to the InventoryTransfer DMO Object **ShipmentStatus** field.
* The ProductTransfer DLO field **DestinationLocationId** maps to the InventoryTransfer DMO Object **DestinationLocationId** field.
* The ProductTransfer DLO field **ProductTransferNumber** maps to the InventoryTransfer DMO Object **InventoryTransferNumber** field.
* The ProductTransfer DLO field **Description** maps to the InventoryTransfer DMO Object **Description** field.
* The ProductTransfer DLO field **SourceProductItemId** maps to the InventoryTransfer DMO Object **SourceLocationProductInvId** field.
* The ProductTransfer DLO field **QuantitySent** maps to the InventoryTransfer DMO Object **SentQuantity** field.
* The ProductTransfer DLO field **OwnerId** maps to the InventoryTransfer DMO Object **OwnerId** field.
* The ProductTransfer DLO field **QuantityReceived** maps to the InventoryTransfer DMO Object **ReceivedQuantity** field.
* The ProductTransfer DLO field **DataSourceObject** maps to the InventoryTransfer DMO Object **DataSourceObjectId** field.
* The ProductTransfer DLO field **CreatedById** maps to the InventoryTransfer DMO Object **CreatedById** field.
* The ProductTransfer DLO field **SourceLocationId** maps to the InventoryTransfer DMO Object **SourceLocationId** field.
* The ProductTransfer DLO field **Product2TransferRecordMode** maps to the InventoryTransfer DMO Object **InventoryTransferRecordMode** field.
* The ProductTransfer DLO field **ProductRequestId** maps to the InventoryTransfer DMO Object **InventoryRequestId** field.
* The ProductTransfer DLO field **ShipmentTrackingNumber** maps to the InventoryTransfer DMO Object **ShipmentTrackingNumber** field.
* The ProductTransfer DLO field **ExpectedPickupDate** maps to the InventoryTransfer DMO Object **ExpectedPickupDateTime** field.
