---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eea04e970a442d3d946679e57d5cf51cd4c115c085b67090e953e4dfa9dcaff9
title: OrderItem DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-orderitem_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-orderitem_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c94f0c45185b641124ceaca1b21ff467e7684ef21996f1ee950f4ca7f7437004
products:
  - Data 360
---
# OrderItem DLO Mappings

The OrderItem object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for OrderItem](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OrderItem_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the SalesOrderProduct DMO Object
The OrderItem DLO is mapped to the [SalesOrderProduct DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-salesorderproductdmo-dmo.md).


![Mapping diagram for OrderItem DLO to SalesOrderProduct DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OrderItem_to_SalesOrderProductDmo_def_v3.svg '{"class": "image-lg"}')
* The OrderItem DLO field **AvailableQuantity** maps to the SalesOrderProduct DMO Object **AvailableQuantity** field.
* The OrderItem DLO field **CreatedDate** maps to the SalesOrderProduct DMO Object **CreatedDate** field.
* The OrderItem DLO field **DataSourceObject** maps to the SalesOrderProduct DMO Object **DataSourceObjectId** field.
* The OrderItem DLO field **DataSource** maps to the SalesOrderProduct DMO Object **DataSourceId** field.
* The OrderItem DLO field **Description** maps to the SalesOrderProduct DMO Object **Description** field.
* The OrderItem DLO field **Id** maps to the SalesOrderProduct DMO Object **Id** field.
* The OrderItem DLO field **LastModifiedDate** maps to the SalesOrderProduct DMO Object **LastModifiedDate** field.
* The OrderItem DLO field **ListPrice** maps to the SalesOrderProduct DMO Object **ListPriceAmount** field.
* The OrderItem DLO field **NetUnitPrice** maps to the SalesOrderProduct DMO Object **UnitPriceAmount** field.
* The OrderItem DLO field **OrderId** maps to the SalesOrderProduct DMO Object **SalesOrderId** field.
* The OrderItem DLO field **OrderItemNumber** maps to the SalesOrderProduct DMO Object **OrderProductNumber** field.
* The OrderItem DLO field **OriginalOrderItemId** maps to the SalesOrderProduct DMO Object **OriginalOrderProductId** field.
* The OrderItem DLO field **PricebookEntryId** maps to the SalesOrderProduct DMO Object **PricebookEntryId** field.
* The OrderItem DLO field **Product2Id** maps to the SalesOrderProduct DMO Object **ProductId** field.
* The OrderItem DLO field **ProductSellingModelId** maps to the SalesOrderProduct DMO Object **SalesModelId** field.
* The OrderItem DLO field **Quantity** maps to the SalesOrderProduct DMO Object **OrderedQuantity** field.
* The OrderItem DLO field **TotalPrice** maps to the SalesOrderProduct DMO Object **TotalPriceAmount** field.
* The OrderItem DLO field **ServiceDate** maps to the SalesOrderProduct DMO Object **RequestedStartDate** field.
* The OrderItem DLO field **EndDate** maps to the SalesOrderProduct DMO Object **RequestedEndDate** field.
* The OrderItem DLO field **QuoteLineItem** maps to the SalesOrderProduct DMO Object **QuoteLineItemId** field.
