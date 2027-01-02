---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40ea545cfcc0242813b97a3d3347dc825a7bc46f79af75fce808d7f36b3cf32e
title: FulfillmentOrderItemTax DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-fulfillmentorderitemtax_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-fulfillmentorderitemtax_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87731ddd263c1d2bf0170ff9e6bb9e0e0ba95c9a826799c9817df1c92a4fb0b4
products:
  - Data 360
---
# FulfillmentOrderItemTax DLO Mappings

The FulfillmentOrderItemTax object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for FulfillmentOrderItemTax](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FulfillmentOrderItemTax_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the FulfillmentOrderTax DMO Object
The FulfillmentOrderItemTax DLO is mapped to the [FulfillmentOrderTax DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-fulfillmentordertaxdmo-dmo.md).


![Mapping diagram for FulfillmentOrderItemTax DLO to FulfillmentOrderTax DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FulfillmentOrderItemTax_to_FulfillmentOrderTaxDmo_def_v3.svg '{"class": "image-lg"}')
* The FulfillmentOrderItemTax DLO field **DataSourceObject** maps to the FulfillmentOrderTax DMO Object **DataSourceObjectId** field.
* The FulfillmentOrderItemTax DLO field **DataSource** maps to the FulfillmentOrderTax DMO Object **DataSourceId** field.
* The FulfillmentOrderItemTax DLO field **Id** maps to the FulfillmentOrderTax DMO Object **FulfillmentOrderProductTaxId** field.
* The FulfillmentOrderItemTax DLO field **Type** maps to the FulfillmentOrderTax DMO Object **FulfillmentOrderTaxType** field.
* The FulfillmentOrderItemTax DLO field **Id** maps to the FulfillmentOrderTax DMO Object **Id** field.
* The FulfillmentOrderItemTax DLO field **CreatedDate** maps to the FulfillmentOrderTax DMO Object **CreatedDate** field.

## Mappings to the FulfillmentOrderProductTax DMO Object
The FulfillmentOrderItemTax DLO is mapped to the [FulfillmentOrderProductTax DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-fulfillmentorderproducttaxdmo-dmo.md).


![Mapping diagram for FulfillmentOrderItemTax DLO to FulfillmentOrderProductTax DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FulfillmentOrderItemTax_to_FulfillmentOrderProductTaxDmo_def_v3.svg '{"class": "image-lg"}')
* The FulfillmentOrderItemTax DLO field **Amount** maps to the FulfillmentOrderProductTax DMO Object **FulfillmentOrderProductTaxAmount** field.
* The FulfillmentOrderItemTax DLO field **DataSource** maps to the FulfillmentOrderProductTax DMO Object **DataSourceId** field.
* The FulfillmentOrderItemTax DLO field **FulfillmentOrderItemTaxNumber** maps to the FulfillmentOrderProductTax DMO Object **NameInterfaceField** field.
* The FulfillmentOrderItemTax DLO field **DataSourceObject** maps to the FulfillmentOrderProductTax DMO Object **DataSourceObjectId** field.
* The FulfillmentOrderItemTax DLO field **FulfillmentOrderLineItemId** maps to the FulfillmentOrderProductTax DMO Object **FulfillmentOrderProductId** field.
* The FulfillmentOrderItemTax DLO field **Id** maps to the FulfillmentOrderProductTax DMO Object **Id** field.
* The FulfillmentOrderItemTax DLO field **CreatedDate** maps to the FulfillmentOrderProductTax DMO Object **CreatedDate** field.
