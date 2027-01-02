---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0a0eeb00f2af10d8100e5279b7e1453cc091ed2bb289720cfd75bf47b282f72
title: ReturnOrderItemTax DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-returnorderitemtax_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-returnorderitemtax_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3298e4ba8c672c2c7fa760ac67ab69c4d2b7972a2f98f03fedbfd11e6256f223
products:
  - Data 360
---
# ReturnOrderItemTax DLO Mappings

The ReturnOrderItemTax object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ReturnOrderItemTax](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ReturnOrderItemTax_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ReturnOrderProductTax DMO Object
The ReturnOrderItemTax DLO is mapped to the [ReturnOrderProductTax DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-returnorderproducttaxdmo-dmo.md).


![Mapping diagram for ReturnOrderItemTax DLO to ReturnOrderProductTax DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ReturnOrderItemTax_to_ReturnOrderProductTaxDmo_def_v3.svg '{"class": "image-lg"}')
* The ReturnOrderItemTax DLO field **Type** maps to the ReturnOrderProductTax DMO Object **ReturnOrderProductTaxType** field.
* The ReturnOrderItemTax DLO field **ReturnOrderItemAdjustmentId** maps to the ReturnOrderProductTax DMO Object **ReturnOrderProductPriceAdjId** field.
* The ReturnOrderItemTax DLO field **Rate** maps to the ReturnOrderProductTax DMO Object **TaxRatePercent** field.
* The ReturnOrderItemTax DLO field **TaxEffectiveDate** maps to the ReturnOrderProductTax DMO Object **TaxEffectiveDate** field.
* The ReturnOrderItemTax DLO field **DataSourceObject** maps to the ReturnOrderProductTax DMO Object **DataSourceObjectId** field.
* The ReturnOrderItemTax DLO field **OrderItemTaxLineItemSummaryId** maps to the ReturnOrderProductTax DMO Object **SalesOrderProductTaxId** field.
* The ReturnOrderItemTax DLO field **Id** maps to the ReturnOrderProductTax DMO Object **Id** field.
* The ReturnOrderItemTax DLO field **ReturnOrderItemTaxNumber** maps to the ReturnOrderProductTax DMO Object **NameInterfaceField** field.
* The ReturnOrderItemTax DLO field **Description** maps to the ReturnOrderProductTax DMO Object **Description** field.
* The ReturnOrderItemTax DLO field **Amount** maps to the ReturnOrderProductTax DMO Object **TaxAmount** field.
* The ReturnOrderItemTax DLO field **DataSource** maps to the ReturnOrderProductTax DMO Object **DataSourceId** field.
* The ReturnOrderItemTax DLO field **ReturnOrderLineItemId** maps to the ReturnOrderProductTax DMO Object **ReturnOrderProductId** field.
* The ReturnOrderItemTax DLO field **CreatedDate** maps to the ReturnOrderProductTax DMO Object **CreatedDate** field.
