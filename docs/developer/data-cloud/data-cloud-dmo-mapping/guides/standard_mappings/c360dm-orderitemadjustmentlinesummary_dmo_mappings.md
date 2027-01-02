---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9022344fb36a3d45740f48fa5efcce72e5a07a54ebae06f9aa06e7223fca1004
title: OrderItemAdjustmentLineSummary DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-orderitemadjustmentlinesummary_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-orderitemadjustmentlinesummary_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60dbd953aff517cede05a2e26e77f1a08bb2dd0a06a0ddb52b81e82e7c56dbaf
products:
  - Data 360
---
# OrderItemAdjustmentLineSummary DLO Mappings

The OrderItemAdjustmentLineSummary object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for OrderItemAdjustmentLineSummary](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OrderItemAdjustmentLineSummary_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the SalesOrderProductPriceAdjustment DMO Object
The OrderItemAdjustmentLineSummary DLO is mapped to the [SalesOrderProductPriceAdjustment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-salesorderproductpriceadjustmentdmo-dmo.md).


![Mapping diagram for OrderItemAdjustmentLineSummary DLO to SalesOrderProductPriceAdjustment DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OrderItemAdjustmentLineSummary_to_SalesOrderProductPriceAdjustmentDmo_def_v3.svg '{"class": "image-lg"}')
* The OrderItemAdjustmentLineSummary DLO field **Id** maps to the SalesOrderProductPriceAdjustment DMO Object **PriceAdjustmentGroupId** field.
* The OrderItemAdjustmentLineSummary DLO field **DataSourceObject** maps to the SalesOrderProductPriceAdjustment DMO Object **DataSourceObjectId** field.
* The OrderItemAdjustmentLineSummary DLO field **Description** maps to the SalesOrderProductPriceAdjustment DMO Object **Description** field.
* The OrderItemAdjustmentLineSummary DLO field **OrderItemSummaryId** maps to the SalesOrderProductPriceAdjustment DMO Object **SalesOrderProductId** field.
* The OrderItemAdjustmentLineSummary DLO field **Amount** maps to the SalesOrderProductPriceAdjustment DMO Object **AdjustmentAmount** field.
* The OrderItemAdjustmentLineSummary DLO field **OrderAdjustmentGroupSummaryId** maps to the SalesOrderProductPriceAdjustment DMO Object **SalesOrderPriceAdjustmentId** field.
* The OrderItemAdjustmentLineSummary DLO field **TotalTaxAmount** maps to the SalesOrderProductPriceAdjustment DMO Object **AdjustmentTaxAmount** field.
* The OrderItemAdjustmentLineSummary DLO field **DataSource** maps to the SalesOrderProductPriceAdjustment DMO Object **DataSourceId** field.
* The OrderItemAdjustmentLineSummary DLO field **Id** maps to the SalesOrderProductPriceAdjustment DMO Object **Id** field.
* The OrderItemAdjustmentLineSummary DLO field **TotalAmtWithTax** maps to the SalesOrderProductPriceAdjustment DMO Object **SalesOrderProductPriceAdjAmt** field.
* The OrderItemAdjustmentLineSummary DLO field **CreatedDate** maps to the SalesOrderProductPriceAdjustment DMO Object **CreatedDate** field.

## Mappings to the PriceAdjustmentGroup DMO Object
The OrderItemAdjustmentLineSummary DLO is mapped to the [PriceAdjustmentGroup DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-priceadjustmentgroupdmo-dmo.md).


![Mapping diagram for OrderItemAdjustmentLineSummary DLO to PriceAdjustmentGroup DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OrderItemAdjustmentLineSummary_to_PriceAdjustmentGroupDmo_def_v3.svg '{"class": "image-lg"}')
* The OrderItemAdjustmentLineSummary DLO field **DataSource** maps to the PriceAdjustmentGroup DMO Object **DataSourceId** field.
* The OrderItemAdjustmentLineSummary DLO field **Name** maps to the PriceAdjustmentGroup DMO Object **NameInterfaceField** field.
* The OrderItemAdjustmentLineSummary DLO field **OrderAdjustmentGroupSummaryId** maps to the PriceAdjustmentGroup DMO Object **SalesOrderPriceAdjustmentId** field.
* The OrderItemAdjustmentLineSummary DLO field **DataSourceObject** maps to the PriceAdjustmentGroup DMO Object **DataSourceObjectId** field.
* The OrderItemAdjustmentLineSummary DLO field **Id** maps to the PriceAdjustmentGroup DMO Object **SalesOrderProductPriceAdjustmentId** field.
* The OrderItemAdjustmentLineSummary DLO field **OriginalOrderItemAdjustmentLineItemId** maps to the PriceAdjustmentGroup DMO Object **OriginalPriceAdjustmentGroupId** field.
* The OrderItemAdjustmentLineSummary DLO field **AdjustmentCauseId** maps to the PriceAdjustmentGroup DMO Object **PromotionId** field.
* The OrderItemAdjustmentLineSummary DLO field **Amount** maps to the PriceAdjustmentGroup DMO Object **AdjustmentAmount** field.
* The OrderItemAdjustmentLineSummary DLO field **Id** maps to the PriceAdjustmentGroup DMO Object **Id** field.
* The OrderItemAdjustmentLineSummary DLO field **Description** maps to the PriceAdjustmentGroup DMO Object **Description** field.
* The OrderItemAdjustmentLineSummary DLO field **AdjustmentBasisReferenceId** maps to the PriceAdjustmentGroup DMO Object **CouponId** field.
* The OrderItemAdjustmentLineSummary DLO field **SystemModstamp** maps to the PriceAdjustmentGroup DMO Object **LastModifiedDate** field.
* The OrderItemAdjustmentLineSummary DLO field **CreatedDate** maps to the PriceAdjustmentGroup DMO Object **CreatedDate** field.
