---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2b093c0129936f198250f248f44df7884d1168f5f8ed84287b5fda27e5e41cd
title: OrderItemSummary DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-orderitemsummary_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-orderitemsummary_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4b24bfbb452118ce35703f14c749a037a9f9ebd23c130f11f78e8652c924419
products:
  - Data 360
---
# OrderItemSummary DLO Mappings

The OrderItemSummary object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for OrderItemSummary](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OrderItemSummary_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the SalesOrderProduct DMO Object
The OrderItemSummary DLO is mapped to the [SalesOrderProduct DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-salesorderproductdmo-dmo.md).


![Mapping diagram for OrderItemSummary DLO to SalesOrderProduct DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OrderItemSummary_to_SalesOrderProductDmo_def_v3.svg '{"class": "image-lg"}')
* The OrderItemSummary DLO field **DataSourceObject** maps to the SalesOrderProduct DMO Object **DataSourceObjectId** field.
* The OrderItemSummary DLO field **ProductCode** maps to the SalesOrderProduct DMO Object **OrderProductNumber** field.
* The OrderItemSummary DLO field **TotalPrice** maps to the SalesOrderProduct DMO Object **TotalPriceAmount** field.
* The OrderItemSummary DLO field **ServiceDate** maps to the SalesOrderProduct DMO Object **PromisedDate** field.
* The OrderItemSummary DLO field **EndDate** maps to the SalesOrderProduct DMO Object **RequestedEndDate** field.
* The OrderItemSummary DLO field **ServiceDate** maps to the SalesOrderProduct DMO Object **RequestedStartDate** field.
* The OrderItemSummary DLO field **TotalAdjustmentTaxAmount** maps to the SalesOrderProduct DMO Object **TotalAdjustmentTaxAmount** field.
* The OrderItemSummary DLO field **UnitPrice** maps to the SalesOrderProduct DMO Object **UnitPriceAmount** field.
* The OrderItemSummary DLO field **AdjustedLineAmount** maps to the SalesOrderProduct DMO Object **AdjustedSalesOrderProductAmount** field.
* The OrderItemSummary DLO field **Type** maps to the SalesOrderProduct DMO Object **SalesOrderProductType** field.
* The OrderItemSummary DLO field **TotalAdjustmentAmtWithTax** maps to the SalesOrderProduct DMO Object **TotalWithTaxAdjustmentAmount** field.
* The OrderItemSummary DLO field **TotalAdjustmentAmount** maps to the SalesOrderProduct DMO Object **TotalAdjustmentAmount** field.
* The OrderItemSummary DLO field **QuantityAllocated** maps to the SalesOrderProduct DMO Object **AllocatedQuantity** field.
* The OrderItemSummary DLO field **TotalTaxAmount** maps to the SalesOrderProduct DMO Object **TotalTaxAmount** field.
* The OrderItemSummary DLO field **ListPrice** maps to the SalesOrderProduct DMO Object **ListPriceAmount** field.
* The OrderItemSummary DLO field **CreatedDate** maps to the SalesOrderProduct DMO Object **CreatedDate** field.
* The OrderItemSummary DLO field **QuantityReturned** maps to the SalesOrderProduct DMO Object **ProductReturnQuantity** field.
* The OrderItemSummary DLO field **TotalLineAdjustmentAmount** maps to the SalesOrderProduct DMO Object **TotalLineAdjustmentAmount** field.
* The OrderItemSummary DLO field **TotalAdjustmentDistAmtWithTax** maps to the SalesOrderProduct DMO Object **TotalWithTaxDistAdjustmentAmount** field.
* The OrderItemSummary DLO field **Product2Id** maps to the SalesOrderProduct DMO Object **ProductId** field.
* The OrderItemSummary DLO field **TotalLineAmount** maps to the SalesOrderProduct DMO Object **TotalLineAmount** field.
* The OrderItemSummary DLO field **TotalAdjustmentDistAmount** maps to the SalesOrderProduct DMO Object **TotalDistributedAdjustmentAmount** field.
* The OrderItemSummary DLO field **SystemModstamp** maps to the SalesOrderProduct DMO Object **LastModifiedDate** field.
* The OrderItemSummary DLO field **OrderSummaryId** maps to the SalesOrderProduct DMO Object **SalesOrderId** field.
* The OrderItemSummary DLO field **QuantityOrdered** maps to the SalesOrderProduct DMO Object **OrderedQuantity** field.
* The OrderItemSummary DLO field **TotalLineTaxAmount** maps to the SalesOrderProduct DMO Object **TotalProductTaxAmount** field.
* The OrderItemSummary DLO field **Status** maps to the SalesOrderProduct DMO Object **SalesOrderProductStatusId** field.
* The OrderItemSummary DLO field **Description** maps to the SalesOrderProduct DMO Object **Description** field.
* The OrderItemSummary DLO field **DataSource** maps to the SalesOrderProduct DMO Object **DataSourceId** field.
* The OrderItemSummary DLO field **PricebookEntryId** maps to the SalesOrderProduct DMO Object **PricebookEntryId** field.
* The OrderItemSummary DLO field **TypeCode** maps to the SalesOrderProduct DMO Object **SalesOrderProductSubType** field.
* The OrderItemSummary DLO field **TotalAmtWithTax** maps to the SalesOrderProduct DMO Object **TotalWithTaxAmount** field.
* The OrderItemSummary DLO field **AdjustedLineAmtWithTax** maps to the SalesOrderProduct DMO Object **WithTaxAdjustedLineAmount** field.
* The OrderItemSummary DLO field **Id** maps to the SalesOrderProduct DMO Object **Id** field.
* The OrderItemSummary DLO field **QuantityFulfilled** maps to the SalesOrderProduct DMO Object **QuantityFulfilled** field.
* The OrderItemSummary DLO field **TotalLineAmountWithTax** maps to the SalesOrderProduct DMO Object **TotalWithTaxLineAmount** field.
* The OrderItemSummary DLO field **QuantityNetOrdered** maps to the SalesOrderProduct DMO Object **AvailableQuantity** field.
* The OrderItemSummary DLO field **TotalAdjustmentDistTaxAmount** maps to the SalesOrderProduct DMO Object **TotalDistributedAdjustmentTaxAmount** field.
* The OrderItemSummary DLO field **GrossUnitPrice** maps to the SalesOrderProduct DMO Object **GrossUnitPriceAmount** field.
* The OrderItemSummary DLO field **TotalLineAdjustmentAmtWithTax** maps to the SalesOrderProduct DMO Object **TotalWithTaxLineAdjustmentAmount** field.
* The OrderItemSummary DLO field **TotalAdjustedLineTaxAmount** maps to the SalesOrderProduct DMO Object **SalesOrderProductAdjustedTaxAmount** field.
* The OrderItemSummary DLO field **OrderDeliveryGroupSummaryId** maps to the SalesOrderProduct DMO Object **SalesOrderDeliveryGroupId** field.
