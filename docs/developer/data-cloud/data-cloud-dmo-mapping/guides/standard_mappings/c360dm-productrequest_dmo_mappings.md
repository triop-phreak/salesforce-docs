---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 201b40a37ed5cdd4d40f67e86650a0cf17cd428cc1dc947d980e2bdb6f2bf881
title: ProductRequest DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-productrequest_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-productrequest_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a61ff34f616aebf391b46bdbd275c6be6e6cd5d76826d0e6a9247006aec67ef
products:
  - Data 360
---
# ProductRequest DLO Mappings

The ProductRequest object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ProductRequest](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProductRequest_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the InventoryRequest DMO Object
The ProductRequest DLO is mapped to the [InventoryRequest DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-inventoryrequestdmo-dmo.md).


![Mapping diagram for ProductRequest DLO to InventoryRequest DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProductRequest_to_InventoryRequestDmo_def_v3.svg '{"class": "image-lg"}')
* The ProductRequest DLO field **SourceLocationId** maps to the InventoryRequest DMO Object **SourceLocationId** field.
* The ProductRequest DLO field **WorkOrderLineItemId** maps to the InventoryRequest DMO Object **WorkOrderItemId** field.
* The ProductRequest DLO field **WorkOrderId** maps to the InventoryRequest DMO Object **WorkOrderId** field.
* The ProductRequest DLO field **ShipToGeocodeAccuracy** maps to the InventoryRequest DMO Object **ShipToGeocodeAccuracyType** field.
* The ProductRequest DLO field **DataSource** maps to the InventoryRequest DMO Object **DataSourceId** field.
* The ProductRequest DLO field **AccountId** maps to the InventoryRequest DMO Object **AccountId** field.
* The ProductRequest DLO field **CaseId** maps to the InventoryRequest DMO Object **CaseId** field.
* The ProductRequest DLO field **LastModifiedDate** maps to the InventoryRequest DMO Object **LastModifiedDate** field.
* The ProductRequest DLO field **Status** maps to the InventoryRequest DMO Object **InventoryRequestStatus** field.
* The ProductRequest DLO field **CreatedById** maps to the InventoryRequest DMO Object **CreatedById** field.
* The ProductRequest DLO field **LastModifiedById** maps to the InventoryRequest DMO Object **LastModifiedById** field.
* The ProductRequest DLO field **ShipToLatitude** maps to the InventoryRequest DMO Object **ShipToLatitude** field.
* The ProductRequest DLO field **OwnerId** maps to the InventoryRequest DMO Object **OwnerId** field.
* The ProductRequest DLO field **ShipToLongitude** maps to the InventoryRequest DMO Object **ShipToLongitude** field.
* The ProductRequest DLO field **ShipToStreet** maps to the InventoryRequest DMO Object **ShipToAddressId** field.
* The ProductRequest DLO field **CreatedDate** maps to the InventoryRequest DMO Object **CreatedDate** field.
* The ProductRequest DLO field **DestinationLocationId** maps to the InventoryRequest DMO Object **DestinationLocationId** field.
* The ProductRequest DLO field **ShipmentType** maps to the InventoryRequest DMO Object **ShipmentType** field.
* The ProductRequest DLO field **Description** maps to the InventoryRequest DMO Object **Description** field.
* The ProductRequest DLO field **NeedByDate** maps to the InventoryRequest DMO Object **NeedByDateTime** field.
* The ProductRequest DLO field **ProductRequestNumber** maps to the InventoryRequest DMO Object **InventoryRequestNumber** field.
* The ProductRequest DLO field **DataSourceObject** maps to the InventoryRequest DMO Object **DataSourceObjectId** field.
* The ProductRequest DLO field **Id** maps to the InventoryRequest DMO Object **Id** field.
