---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d2e3f1dfd453ee49730dcdf396f8f42b6f586d31c550f528ccf46d0d10881e5
title: ProductConsumed DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-productconsumed_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-productconsumed_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6260d390d980fcf56e3dd315809cacf6ce21e2e0d6edf188351b92715340d4ea
products:
  - Data 360
---
# ProductConsumed DLO Mappings

The ProductConsumed object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ProductConsumed](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProductConsumed_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ConsumedLocationProduct DMO Object
The ProductConsumed DLO is mapped to the [ConsumedLocationProduct DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-consumedlocationproductdmo-dmo.md).


![Mapping diagram for ProductConsumed DLO to ConsumedLocationProduct DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProductConsumed_to_ConsumedLocationProductDmo_def_v3.svg '{"class": "image-lg"}')
* The ProductConsumed DLO field **DataSource** maps to the ConsumedLocationProduct DMO Object **DataSourceId** field.
* The ProductConsumed DLO field **WorkOrderLineItemId** maps to the ConsumedLocationProduct DMO Object **WorkOrderItemId** field.
* The ProductConsumed DLO field **ProductItemId** maps to the ConsumedLocationProduct DMO Object **LocationProductInventoryId** field.
* The ProductConsumed DLO field **TotalPrice** maps to the ConsumedLocationProduct DMO Object **TotalPriceAmount** field.
* The ProductConsumed DLO field **DataSourceObject** maps to the ConsumedLocationProduct DMO Object **DataSourceObjectId** field.
* The ProductConsumed DLO field **IsConsumed** maps to the ConsumedLocationProduct DMO Object **IsConsumed** field.
* The ProductConsumed DLO field **ListPrice** maps to the ConsumedLocationProduct DMO Object **ListPriceAmount** field.
* The ProductConsumed DLO field **Subtotal** maps to the ConsumedLocationProduct DMO Object **SubTotalPriceAmount** field.
* The ProductConsumed DLO field **UnitPrice** maps to the ConsumedLocationProduct DMO Object **UnitPrice** field.
* The ProductConsumed DLO field **Discount** maps to the ConsumedLocationProduct DMO Object **DiscountPercent** field.
* The ProductConsumed DLO field **Product2Id** maps to the ConsumedLocationProduct DMO Object **ProductId** field.
* The ProductConsumed DLO field **QuantityUnitOfMeasure** maps to the ConsumedLocationProduct DMO Object **QuantityUnitOfMeasure** field.
* The ProductConsumed DLO field **IsProduct2Serialized** maps to the ConsumedLocationProduct DMO Object **IsProductSerialized** field.
* The ProductConsumed DLO field **ProductConsumedNumber** maps to the ConsumedLocationProduct DMO Object **NameInterfaceField** field.
* The ProductConsumed DLO field **Id** maps to the ConsumedLocationProduct DMO Object **Id** field.
* The ProductConsumed DLO field **CreatedDate** maps to the ConsumedLocationProduct DMO Object **CreatedDate** field.
* The ProductConsumed DLO field **WorkOrderId** maps to the ConsumedLocationProduct DMO Object **WorkOrderId** field.
* The ProductConsumed DLO field **QuantityConsumed** maps to the ConsumedLocationProduct DMO Object **ConsumedQuantity** field.
* The ProductConsumed DLO field **Description** maps to the ConsumedLocationProduct DMO Object **Description** field.
* The ProductConsumed DLO field **PricebookEntryId** maps to the ConsumedLocationProduct DMO Object **PriceBookEntryId** field.
* The ProductConsumed DLO field **CreatedById** maps to the ConsumedLocationProduct DMO Object **CreatedById** field.
