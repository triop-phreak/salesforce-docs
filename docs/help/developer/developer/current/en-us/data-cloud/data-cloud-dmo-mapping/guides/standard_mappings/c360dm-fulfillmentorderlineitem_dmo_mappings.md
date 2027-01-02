---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88e9c770105c02fcfad3424d3bb2bf9f55f1c3d475e4232d009f99df8f8ceb12
title: FulfillmentOrderLineItem DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-fulfillmentorderlineitem_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-fulfillmentorderlineitem_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19e6de76c137fa10794a4391644943b6bf3bd275ed3804a2ff8b81c4173e70cd
products:
  - Data 360
---
# FulfillmentOrderLineItem DLO Mappings

The FulfillmentOrderLineItem object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for FulfillmentOrderLineItem](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FulfillmentOrderLineItem_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the FulfillmentOrderProduct DMO Object
The FulfillmentOrderLineItem DLO is mapped to the [FulfillmentOrderProduct DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-fulfillmentorderproductdmo-dmo.md).


![Mapping diagram for FulfillmentOrderLineItem DLO to FulfillmentOrderProduct DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FulfillmentOrderLineItem_to_FulfillmentOrderProductDmo_def_v3.svg '{"class": "image-lg"}')
* The FulfillmentOrderLineItem DLO field **Id** maps to the FulfillmentOrderProduct DMO Object **Id** field.
* The FulfillmentOrderLineItem DLO field **TotalAmount** maps to the FulfillmentOrderProduct DMO Object **TotalAmount** field.
* The FulfillmentOrderLineItem DLO field **EndDate** maps to the FulfillmentOrderProduct DMO Object **RequestedEndDate** field.
* The FulfillmentOrderLineItem DLO field **TotalLineAmount** maps to the FulfillmentOrderProduct DMO Object **ProductAmount** field.
* The FulfillmentOrderLineItem DLO field **TotalTaxAmount** maps to the FulfillmentOrderProduct DMO Object **TotalTaxAmount** field.
* The FulfillmentOrderLineItem DLO field **OrderItemSummaryId** maps to the FulfillmentOrderProduct DMO Object **SalesOrderProductId** field.
* The FulfillmentOrderLineItem DLO field **TotalAdjustmentTaxAmount** maps to the FulfillmentOrderProduct DMO Object **TotalAdjustmentTaxAmount** field.
* The FulfillmentOrderLineItem DLO field **TotalLineTaxAmount** maps to the FulfillmentOrderProduct DMO Object **TotalProductTaxAmount** field.
* The FulfillmentOrderLineItem DLO field **FulfillmentOrderLineItemNumber** maps to the FulfillmentOrderProduct DMO Object **Number** field.
* The FulfillmentOrderLineItem DLO field **Product2Id** maps to the FulfillmentOrderProduct DMO Object **OriginalSalesOrderProductId** field.
* The FulfillmentOrderLineItem DLO field **OriginalQuantity** maps to the FulfillmentOrderProduct DMO Object **OrderedQuantity** field.
* The FulfillmentOrderLineItem DLO field **ServiceDate** maps to the FulfillmentOrderProduct DMO Object **RequestedStartDate** field.
* The FulfillmentOrderLineItem DLO field **UnitPrice** maps to the FulfillmentOrderProduct DMO Object **UnitPriceAmount** field.
* The FulfillmentOrderLineItem DLO field **Quantity** maps to the FulfillmentOrderProduct DMO Object **FulfilledQuantity** field.
* The FulfillmentOrderLineItem DLO field **DataSourceObject** maps to the FulfillmentOrderProduct DMO Object **DataSourceObjectId** field.
* The FulfillmentOrderLineItem DLO field **TotalAdjustmentAmount** maps to the FulfillmentOrderProduct DMO Object **TotalAdjustmentAmount** field.
* The FulfillmentOrderLineItem DLO field **Description** maps to the FulfillmentOrderProduct DMO Object **Description** field.
* The FulfillmentOrderLineItem DLO field **TotalPrice** maps to the FulfillmentOrderProduct DMO Object **GrandTotalAmount** field.
* The FulfillmentOrderLineItem DLO field **QuantityUnitOfMeasure** maps to the FulfillmentOrderProduct DMO Object **QuantityUnitOfMeasure** field.
* The FulfillmentOrderLineItem DLO field **TotalLineAmountWithTax** maps to the FulfillmentOrderProduct DMO Object **TotalLineAmountWithTax** field.
* The FulfillmentOrderLineItem DLO field **FulfillmentOrderId** maps to the FulfillmentOrderProduct DMO Object **FulfillmentOrderId** field.
* The FulfillmentOrderLineItem DLO field **DataSource** maps to the FulfillmentOrderProduct DMO Object **DataSourceId** field.
* The FulfillmentOrderLineItem DLO field **GrossUnitPrice** maps to the FulfillmentOrderProduct DMO Object **GrossUnitPrice** field.
* The FulfillmentOrderLineItem DLO field **CreatedDate** maps to the FulfillmentOrderProduct DMO Object **CreatedDate** field.
