---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79b5378c15704129c59303cbf8d137b01aab3887167a0f7c39413cc7fb22c8c6
title: OrderItemTaxLineItemSummary DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-orderitemtaxlineitemsummary_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-orderitemtaxlineitemsummary_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 563911d0adb98a6202fab530f47bbea60a51c93fd9ecbb7e5f6365f2e5e6c3cc
products:
  - Data 360
---
# OrderItemTaxLineItemSummary DLO Mappings

The OrderItemTaxLineItemSummary object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for OrderItemTaxLineItemSummary](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OrderItemTaxLineItemSummary_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Tax DMO Object
The OrderItemTaxLineItemSummary DLO is mapped to the [Tax DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-taxdmo-dmo.md).


![Mapping diagram for OrderItemTaxLineItemSummary DLO to Tax DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OrderItemTaxLineItemSummary_to_TaxDmo_def_v3.svg '{"class": "image-lg"}')
* The OrderItemTaxLineItemSummary DLO field **DataSource** maps to the Tax DMO Object **DataSourceId** field.
* The OrderItemTaxLineItemSummary DLO field **OrderItemAdjustmentLineSummaryId** maps to the Tax DMO Object **SalesOrderProductPriceAdjTaxId** field.
* The OrderItemTaxLineItemSummary DLO field **DataSourceObject** maps to the Tax DMO Object **DataSourceObjectId** field.
* The OrderItemTaxLineItemSummary DLO field **Id** maps to the Tax DMO Object **Id** field.
* The OrderItemTaxLineItemSummary DLO field **Rate** maps to the Tax DMO Object **TaxRatePercent** field.
* The OrderItemTaxLineItemSummary DLO field **Id** maps to the Tax DMO Object **SalesOrderProductTaxId** field.
* The OrderItemTaxLineItemSummary DLO field **Name** maps to the Tax DMO Object **NameInterfaceField** field.
* The OrderItemTaxLineItemSummary DLO field **Type** maps to the Tax DMO Object **SalesOrderTaxType** field.
* The OrderItemTaxLineItemSummary DLO field **SystemModstamp** maps to the Tax DMO Object **LastModifiedDate** field.
* The OrderItemTaxLineItemSummary DLO field **CreatedDate** maps to the Tax DMO Object **CreatedDate** field.

## Mappings to the SalesOrderProductTax DMO Object
The OrderItemTaxLineItemSummary DLO is mapped to the [SalesOrderProductTax DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-salesorderproducttaxdmo-dmo.md).


![Mapping diagram for OrderItemTaxLineItemSummary DLO to SalesOrderProductTax DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OrderItemTaxLineItemSummary_to_SalesOrderProductTaxDmo_def_v3.svg '{"class": "image-lg"}')
* The OrderItemTaxLineItemSummary DLO field **Description** maps to the SalesOrderProductTax DMO Object **Description** field.
* The OrderItemTaxLineItemSummary DLO field **DataSourceObject** maps to the SalesOrderProductTax DMO Object **DataSourceObjectId** field.
* The OrderItemTaxLineItemSummary DLO field **Amount** maps to the SalesOrderProductTax DMO Object **TaxAmount** field.
* The OrderItemTaxLineItemSummary DLO field **OrderItemSummaryId** maps to the SalesOrderProductTax DMO Object **SalesOrderProductId** field.
* The OrderItemTaxLineItemSummary DLO field **Id** maps to the SalesOrderProductTax DMO Object **TaxId** field.
* The OrderItemTaxLineItemSummary DLO field **OriginalOrderItemTaxLineItemId** maps to the SalesOrderProductTax DMO Object **OriginalSalesOrderProductTaxId** field.
* The OrderItemTaxLineItemSummary DLO field **Id** maps to the SalesOrderProductTax DMO Object **Id** field.
* The OrderItemTaxLineItemSummary DLO field **DataSource** maps to the SalesOrderProductTax DMO Object **DataSourceId** field.
* The OrderItemTaxLineItemSummary DLO field **Type** maps to the SalesOrderProductTax DMO Object **SalesOrderTaxType** field.
* The OrderItemTaxLineItemSummary DLO field **Name** maps to the SalesOrderProductTax DMO Object **NameInterfaceField** field.
* The OrderItemTaxLineItemSummary DLO field **TaxEffectiveDate** maps to the SalesOrderProductTax DMO Object **TaxEffectiveDate** field.
* The OrderItemTaxLineItemSummary DLO field **SystemModstamp** maps to the SalesOrderProductTax DMO Object **LastModifiedDate** field.
* The OrderItemTaxLineItemSummary DLO field **CreatedDate** maps to the SalesOrderProductTax DMO Object **CreatedDate** field.
