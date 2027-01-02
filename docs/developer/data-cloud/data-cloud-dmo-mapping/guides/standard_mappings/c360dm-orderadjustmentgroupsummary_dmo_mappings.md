---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65f81b8ed854d2dcf30b9bb6fa2031b0f377c90c2ac61e34b1d6a38384774b59
title: OrderAdjustmentGroupSummary DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-orderadjustmentgroupsummary_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-orderadjustmentgroupsummary_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f04f9daf95bc4871bf4f46aafc84b3b7002a784eab20bcd2f14215b2d1c80c8
products:
  - Data 360
---
# OrderAdjustmentGroupSummary DLO Mappings

The OrderAdjustmentGroupSummary object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for OrderAdjustmentGroupSummary](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OrderAdjustmentGroupSummary_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the SalesOrderPriceAdjustment DMO Object
The OrderAdjustmentGroupSummary DLO is mapped to the [SalesOrderPriceAdjustment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-salesorderpriceadjustmentdmo-dmo.md).


![Mapping diagram for OrderAdjustmentGroupSummary DLO to SalesOrderPriceAdjustment DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OrderAdjustmentGroupSummary_to_SalesOrderPriceAdjustmentDmo_def_v3.svg '{"class": "image-lg"}')
* The OrderAdjustmentGroupSummary DLO field **Id** maps to the SalesOrderPriceAdjustment DMO Object **PriceAdjustmentGroupId** field.
* The OrderAdjustmentGroupSummary DLO field **DataSourceObject** maps to the SalesOrderPriceAdjustment DMO Object **DataSourceObjectId** field.
* The OrderAdjustmentGroupSummary DLO field **GrandTotalAmount** maps to the SalesOrderPriceAdjustment DMO Object **GrandTotalAmount** field.
* The OrderAdjustmentGroupSummary DLO field **OrderSummaryId** maps to the SalesOrderPriceAdjustment DMO Object **SalesOrderId** field.
* The OrderAdjustmentGroupSummary DLO field **DataSource** maps to the SalesOrderPriceAdjustment DMO Object **DataSourceId** field.
* The OrderAdjustmentGroupSummary DLO field **Id** maps to the SalesOrderPriceAdjustment DMO Object **Id** field.
* The OrderAdjustmentGroupSummary DLO field **TotalTaxAmount** maps to the SalesOrderPriceAdjustment DMO Object **TotalAdjustmentTaxAmount** field.
* The OrderAdjustmentGroupSummary DLO field **SystemModstamp** maps to the SalesOrderPriceAdjustment DMO Object **LastModifiedDate** field.
* The OrderAdjustmentGroupSummary DLO field **CreatedDate** maps to the SalesOrderPriceAdjustment DMO Object **CreatedDate** field.

## Mappings to the PriceAdjustmentGroup DMO Object
The OrderAdjustmentGroupSummary DLO is mapped to the [PriceAdjustmentGroup DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-priceadjustmentgroupdmo-dmo.md).


![Mapping diagram for OrderAdjustmentGroupSummary DLO to PriceAdjustmentGroup DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OrderAdjustmentGroupSummary_to_PriceAdjustmentGroupDmo_def_v3.svg '{"class": "image-lg"}')
* The OrderAdjustmentGroupSummary DLO field **AdjustmentBasisReferenceId** maps to the PriceAdjustmentGroup DMO Object **CouponId** field.
* The OrderAdjustmentGroupSummary DLO field **Id** maps to the PriceAdjustmentGroup DMO Object **Id** field.
* The OrderAdjustmentGroupSummary DLO field **OriginalOrderAdjGroupId** maps to the PriceAdjustmentGroup DMO Object **OriginalPriceAdjustmentGroupId** field.
* The OrderAdjustmentGroupSummary DLO field **TotalAmount** maps to the PriceAdjustmentGroup DMO Object **AdjustmentAmount** field.
* The OrderAdjustmentGroupSummary DLO field **Description** maps to the PriceAdjustmentGroup DMO Object **Description** field.
* The OrderAdjustmentGroupSummary DLO field **Name** maps to the PriceAdjustmentGroup DMO Object **NameInterfaceField** field.
* The OrderAdjustmentGroupSummary DLO field **Type** maps to the PriceAdjustmentGroup DMO Object **SalesOrderPriceAdjustmentTypeId** field.
* The OrderAdjustmentGroupSummary DLO field **DataSourceObject** maps to the PriceAdjustmentGroup DMO Object **DataSourceObjectId** field.
* The OrderAdjustmentGroupSummary DLO field **AdjustmentCauseId** maps to the PriceAdjustmentGroup DMO Object **PromotionId** field.
* The OrderAdjustmentGroupSummary DLO field **DataSource** maps to the PriceAdjustmentGroup DMO Object **DataSourceId** field.
* The OrderAdjustmentGroupSummary DLO field **Id** maps to the PriceAdjustmentGroup DMO Object **SalesOrderPriceAdjustmentId** field.
* The OrderAdjustmentGroupSummary DLO field **SystemModstamp** maps to the PriceAdjustmentGroup DMO Object **LastModifiedDate** field.
* The OrderAdjustmentGroupSummary DLO field **CreatedDate** maps to the PriceAdjustmentGroup DMO Object **CreatedDate** field.
