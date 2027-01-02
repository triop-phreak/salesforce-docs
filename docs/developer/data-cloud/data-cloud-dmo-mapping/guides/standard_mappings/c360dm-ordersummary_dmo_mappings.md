---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f810a9fef7d637aa9ecd218d187e1314b05a243eb95f5d600a8f962d6bfaeb57
title: OrderSummary DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-ordersummary_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-ordersummary_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88df497e1d33f57f2682d387509e00f3da7c7d1e9fe4bdde853c9bb78514131f
products:
  - Data 360
---
# OrderSummary DLO Mappings

The OrderSummary object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for OrderSummary](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OrderSummary_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the SalesOrder DMO Object
The OrderSummary DLO is mapped to the [SalesOrder DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-salesorderdmo-dmo.md).


![Mapping diagram for OrderSummary DLO to SalesOrder DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OrderSummary_to_SalesOrderDmo_def_v3.svg '{"class": "image-lg"}')
* The OrderSummary DLO field **OrderNumber** maps to the SalesOrder DMO Object **OrderNumber** field.
* The OrderSummary DLO field **TotalTaxAmount** maps to the SalesOrder DMO Object **TotalTaxAmount** field.
* The OrderSummary DLO field **TotalAmount** maps to the SalesOrder DMO Object **TotalAmount** field.
* The OrderSummary DLO field **TotalProductAdjDistAmount** maps to the SalesOrder DMO Object **TotalProductAdjustmentDistAmount** field.
* The OrderSummary DLO field **PoNumber** maps to the SalesOrder DMO Object **PurchaseOrderNumber** field.
* The OrderSummary DLO field **TotalProductAmount** maps to the SalesOrder DMO Object **TotalProductAmount** field.
* The OrderSummary DLO field **TotalAdjProductAmtWithTax** maps to the SalesOrder DMO Object **TotalWithTaxProductAdjDistAmount** field.
* The OrderSummary DLO field **TotalAdjDistAmount** maps to the SalesOrder DMO Object **TotalAdjustmentAmount** field.
* The OrderSummary DLO field **DataSourceObject** maps to the SalesOrder DMO Object **DataSourceObjectId** field.
* The OrderSummary DLO field **GrandTotalAmount** maps to the SalesOrder DMO Object **GrandTotalAmount** field.
* The OrderSummary DLO field **DataSource** maps to the SalesOrder DMO Object **DataSourceId** field.
* The OrderSummary DLO field **Description** maps to the SalesOrder DMO Object **Description** field.
* The OrderSummary DLO field **TotalProductTaxAmount** maps to the SalesOrder DMO Object **TotalProductTaxAmount** field.
* The OrderSummary DLO field **TotalAdjustedProductAmount** maps to the SalesOrder DMO Object **AdjustedTotalProductAmount** field.
* The OrderSummary DLO field **TotalProductAmountWithTax** maps to the SalesOrder DMO Object **TotalWithTaxProductAmount** field.
* The OrderSummary DLO field **TotalDeliveryTaxAmount** maps to the SalesOrder DMO Object **TotalDeliveryTaxAmount** field.
* The OrderSummary DLO field **TotalAdjustedDeliveryTaxAmount** maps to the SalesOrder DMO Object **TotalAdjustedDeliveryTaxAmount** field.
* The OrderSummary DLO field **AccountId** maps to the SalesOrder DMO Object **SoldToCustomerId** field.
* The OrderSummary DLO field **TotalDeliveryAmount** maps to the SalesOrder DMO Object **TotalDeliveryAmount** field.
* The OrderSummary DLO field **OwnerId** maps to the SalesOrder DMO Object **OwnerUserId** field.
* The OrderSummary DLO field **TotalDeliveryAdjDistTaxAmount** maps to the SalesOrder DMO Object **TotalDeliveryAdjDistTaxAmount** field.
* The OrderSummary DLO field **TotalAdjDeliveryAmtWithTax** maps to the SalesOrder DMO Object **TotalWithTaxAdjDeliveryAmount** field.
* The OrderSummary DLO field **SalesChannelId** maps to the SalesOrder DMO Object **SalesChannelId** field.
* The OrderSummary DLO field **SalesStoreId** maps to the SalesOrder DMO Object **SalesStoreId** field.
* The OrderSummary DLO field **Status** maps to the SalesOrder DMO Object **SalesOrderStatusId** field.
* The OrderSummary DLO field **Id** maps to the SalesOrder DMO Object **Id** field.
* The OrderSummary DLO field **BusinessModel** maps to the SalesOrder DMO Object **BusinessModel** field.
* The OrderSummary DLO field **TotalAdjustedProductTaxAmount** maps to the SalesOrder DMO Object **AdjustedProductTaxAmount** field.
* The OrderSummary DLO field **TotalProductAdjDistTaxAmount** maps to the SalesOrder DMO Object **TotalProductAdjDistTaxAmount** field.
* The OrderSummary DLO field **TotalDeliveryAmountWithTax** maps to the SalesOrder DMO Object **TotalWithTaxDeliveryAmount** field.
* The OrderSummary DLO field **TotalDeliveryAdjDistAmount** maps to the SalesOrder DMO Object **TotalDeliveryAdjustmentDistAmount** field.
* The OrderSummary DLO field **TotalAdjustedDeliveryAmount** maps to the SalesOrder DMO Object **AdjustedTotalDeliveryAmount** field.
* The OrderSummary DLO field **TotalAdjDistTaxAmount** maps to the SalesOrder DMO Object **TotalAdjustmentTaxAmount** field.
* The OrderSummary DLO field **OrderedDate** maps to the SalesOrder DMO Object **FiledDate** field.
* The OrderSummary DLO field **BillToContactId** maps to the SalesOrder DMO Object **BillToContactId** field.
* The OrderSummary DLO field **OriginalOrderId** maps to the SalesOrder DMO Object **OriginalOrderId** field.
* The OrderSummary DLO field **AccountId** maps to the SalesOrder DMO Object **BillToAccountId** field.
* The OrderSummary DLO field **CreatedDate** maps to the SalesOrder DMO Object **CreatedDate** field.
* The OrderSummary DLO field **SystemModstamp** maps to the SalesOrder DMO Object **LastModifiedDate** field.
* The OrderSummary DLO field **PoDate** maps to the SalesOrder DMO Object **PurchaseOrderDate** field.
* The OrderSummary DLO field **TotalProductAdjDistAmtWithTax** maps to the SalesOrder DMO Object **TotalWithTaxAdjProductAmount** field.
* The OrderSummary DLO field **TaxLocaleType** maps to the SalesOrder DMO Object **TaxPolicy** field.
* The OrderSummary DLO field **TotalDeliveryAdjDistAmtWithTax** maps to the SalesOrder DMO Object **TotalWithTaxDeliveryAdjDistAmount** field.
