---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f12996bd77cdff0a5536112853321dbd789e66d1e6961f739c4285d9e809b6c
title: FulfillmentOrderItemAdjustment DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-fulfillmentorderitemadjustment_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-fulfillmentorderitemadjustment_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41a2f89855196ecf43d2b73d3d551df679539a8036911718ba9b09c1c8b19fc3
products:
  - Data 360
---
# FulfillmentOrderItemAdjustment DLO Mappings

The FulfillmentOrderItemAdjustment object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for FulfillmentOrderItemAdjustment](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FulfillmentOrderItemAdjustment_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the FulfillmentOrderProductPriceAdj DMO Object
The FulfillmentOrderItemAdjustment DLO is mapped to the [FulfillmentOrderProductPriceAdj DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-fulfillmentorderproductpriceadjdmo-dmo.md).


![Mapping diagram for FulfillmentOrderItemAdjustment DLO to FulfillmentOrderProductPriceAdj DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FulfillmentOrderItemAdjustment_to_FulfillmentOrderProductPriceAdjDmo_def_v3.svg '{"class": "image-lg"}')
* The FulfillmentOrderItemAdjustment DLO field **Description** maps to the FulfillmentOrderProductPriceAdj DMO Object **Description** field.
* The FulfillmentOrderItemAdjustment DLO field **DataSourceObject** maps to the FulfillmentOrderProductPriceAdj DMO Object **DataSourceObjectId** field.
* The FulfillmentOrderItemAdjustment DLO field **FulfillmentOrderLineItemId** maps to the FulfillmentOrderProductPriceAdj DMO Object **FulfillmentOrderProductId** field.
* The FulfillmentOrderItemAdjustment DLO field **CouponName** maps to the FulfillmentOrderProductPriceAdj DMO Object **CouponId** field.
* The FulfillmentOrderItemAdjustment DLO field **Id** maps to the FulfillmentOrderProductPriceAdj DMO Object **Id** field.
* The FulfillmentOrderItemAdjustment DLO field **TotalTaxAmount** maps to the FulfillmentOrderProductPriceAdj DMO Object **TotalAdjustmentTaxAmount** field.
* The FulfillmentOrderItemAdjustment DLO field **OrderItemAdjustLineSummaryId** maps to the FulfillmentOrderProductPriceAdj DMO Object **SalesOrderProductPriceAdjId** field.
* The FulfillmentOrderItemAdjustment DLO field **FulfillmentOrderItemAdjustmentNumber** maps to the FulfillmentOrderProductPriceAdj DMO Object **NameInterfaceField** field.
* The FulfillmentOrderItemAdjustment DLO field **PromotionName** maps to the FulfillmentOrderProductPriceAdj DMO Object **PromotionId** field.
* The FulfillmentOrderItemAdjustment DLO field **Amount** maps to the FulfillmentOrderProductPriceAdj DMO Object **AdjustmentAmount** field.
* The FulfillmentOrderItemAdjustment DLO field **TotalAmtWithTax** maps to the FulfillmentOrderProductPriceAdj DMO Object **TotalAdjustmentAmount** field.
* The FulfillmentOrderItemAdjustment DLO field **DataSource** maps to the FulfillmentOrderProductPriceAdj DMO Object **DataSourceId** field.
* The FulfillmentOrderItemAdjustment DLO field **CreatedDate** maps to the FulfillmentOrderProductPriceAdj DMO Object **CreatedDate** field.
