---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 017daef2652d1acf686d76fa7a9bdd29dde960f3f4b8ba8c8c283f7cd29b4132
title: ReturnOrderItemAdjustment DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-returnorderitemadjustment_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-returnorderitemadjustment_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b112c0b2cb8707cf26b93231e5dcdc2579d89d2da6c1adf6817b417dd623f2db
products:
  - Data 360
---
# ReturnOrderItemAdjustment DLO Mappings

The ReturnOrderItemAdjustment object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ReturnOrderItemAdjustment](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ReturnOrderItemAdjustment_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ReturnOrderProdPriceAdj DMO Object
The ReturnOrderItemAdjustment DLO is mapped to the [ReturnOrderProdPriceAdj DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-returnorderprodpriceadjdmo-dmo.md).


![Mapping diagram for ReturnOrderItemAdjustment DLO to ReturnOrderProdPriceAdj DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ReturnOrderItemAdjustment_to_ReturnOrderProdPriceAdjDmo_def_v3.svg '{"class": "image-lg"}')
* The ReturnOrderItemAdjustment DLO field **ReturnOrderLineItemId** maps to the ReturnOrderProdPriceAdj DMO Object **ReturnOrderProductId** field.
* The ReturnOrderItemAdjustment DLO field **DataSourceObject** maps to the ReturnOrderProdPriceAdj DMO Object **DataSourceObjectId** field.
* The ReturnOrderItemAdjustment DLO field **TotalTaxAmount** maps to the ReturnOrderProdPriceAdj DMO Object **TotalTaxAmount** field.
* The ReturnOrderItemAdjustment DLO field **DataSource** maps to the ReturnOrderProdPriceAdj DMO Object **DataSourceId** field.
* The ReturnOrderItemAdjustment DLO field **Id** maps to the ReturnOrderProdPriceAdj DMO Object **Id** field.
* The ReturnOrderItemAdjustment DLO field **TotalAmtWithTax** maps to the ReturnOrderProdPriceAdj DMO Object **WithTaxTotalAmount** field.
* The ReturnOrderItemAdjustment DLO field **Amount** maps to the ReturnOrderProdPriceAdj DMO Object **AdjustmentAmount** field.
* The ReturnOrderItemAdjustment DLO field **OrderItemAdjustLineSummaryId** maps to the ReturnOrderProdPriceAdj DMO Object **SalesOrderProductPriceAdjustmentId** field.
* The ReturnOrderItemAdjustment DLO field **Description** maps to the ReturnOrderProdPriceAdj DMO Object **Description** field.
* The ReturnOrderItemAdjustment DLO field **CreatedDate** maps to the ReturnOrderProdPriceAdj DMO Object **CreatedDate** field.
