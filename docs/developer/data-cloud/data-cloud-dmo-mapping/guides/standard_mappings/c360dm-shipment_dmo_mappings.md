---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a2b68badf461856919807e3e36b166f15a4548de94e56903324c1f32d24fff8
title: Shipment DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-shipment_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-shipment_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05a365fd8062c021afdf334a0a8e783bd8638c625de38646d0af382ea63a3200
products:
  - Data 360
---
# Shipment DLO Mappings

The Shipment object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Shipment](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Shipment_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Shipment DMO Object
The Shipment DLO is mapped to the [Shipment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-shipmentdmo-dmo.md).


![Mapping diagram for Shipment DLO to Shipment DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Shipment_to_ShipmentDmo_def_v3.svg '{"class": "image-lg"}')
* The Shipment DLO field **ActualDeliveryDate** maps to the Shipment DMO Object **ActualDeliveryDateTime** field.
* The Shipment DLO field **DataSourceObject** maps to the Shipment DMO Object **DataSourceObjectId** field.
* The Shipment DLO field **DataSource** maps to the Shipment DMO Object **DataSourceId** field.
* The Shipment DLO field **DestinationLocationId** maps to the Shipment DMO Object **DestinationLocationId** field.
* The Shipment DLO field **FulfillmentOrderId** maps to the Shipment DMO Object **FulfillmentOrderId** field.
* The Shipment DLO field **Id** maps to the Shipment DMO Object **Id** field.
* The Shipment DLO field **ReturnOrderId** maps to the Shipment DMO Object **ReturnOrderId** field.
* The Shipment DLO field **ShipmentNumber** maps to the Shipment DMO Object **ShipmentNumber** field.
* The Shipment DLO field **SourceLocationId** maps to the Shipment DMO Object **SourceLocationId** field.
* The Shipment DLO field **Status** maps to the Shipment DMO Object **ShipmentStatus** field.
* The Shipment DLO field **TotalItemsQuantity** maps to the Shipment DMO Object **TotalItemsQuantity** field.
