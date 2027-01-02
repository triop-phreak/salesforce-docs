---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2224a5978ccf693b399f5e6d8e8f8f6152ff377fb884dd678f7c7833a68d3b51
title: Product2 DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-product2_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-product2_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a778de804672f379e94ef883447434ebaa3c9465309c692c444bcf57b251998
products:
  - Data 360
---
# Product2 DLO Mappings

The Product2 object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Product2](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Product2_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the GoodsProduct DMO Object
The Product2 DLO is mapped to the [GoodsProduct DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-goodsproductdmo-dmo.md).


![Mapping diagram for Product2 DLO to GoodsProduct DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Product2_to_GoodsProductDmo_def_v3.svg '{"class": "image-lg"}')
* The Product2 DLO field **DataSource** maps to the GoodsProduct DMO Object **DataSourceId** field.
* The Product2 DLO field **DataSourceObject** maps to the GoodsProduct DMO Object **DataSourceObjectId** field.
* The Product2 DLO field **Id** maps to the GoodsProduct DMO Object **Id** field.
* The Product2 DLO field **Name** maps to the GoodsProduct DMO Object **NameInterfaceField** field.
* The Product2 DLO field **StockKeepingUnit** maps to the GoodsProduct DMO Object **ProductSku** field.

## Mappings to the Product DMO Object
The Product2 DLO is mapped to the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-productdmo-dmo.md).


![Mapping diagram for Product2 DLO to Product DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Product2_to_ProductDmo_def_v3.svg '{"class": "image-lg"}')
* The Product2 DLO field **CreatedById** maps to the Product DMO Object **OwnerId** field.
* The Product2 DLO field **CreatedById** maps to the Product DMO Object **CreatedById** field.
* The Product2 DLO field **CreatedDate** maps to the Product DMO Object **CreatedDate** field.
* The Product2 DLO field **DataSourceObject** maps to the Product DMO Object **DataSourceObjectId** field.
* The Product2 DLO field **DataSource** maps to the Product DMO Object **DataSourceId** field.
* The Product2 DLO field **Description** maps to the Product DMO Object **Description** field.
* The Product2 DLO field **DisplayUrl** maps to the Product DMO Object **PrimaryProductImageUrl** field.
* The Product2 DLO field **Family** maps to the Product DMO Object **ProductFamily** field.
* The Product2 DLO field **Id** maps to the Product DMO Object **Id** field.
* The Product2 DLO field **IsActive** maps to the Product DMO Object **IsActive** field.
* The Product2 DLO field **IsSerialized** maps to the Product DMO Object **IsSerialized** field.
* The Product2 DLO field **Name** maps to the Product DMO Object **NameInterfaceField** field.
* The Product2 DLO field **ProductCode** maps to the Product DMO Object **ProductCode** field.
* The Product2 DLO field **QuantityUnitOfMeasure** maps to the Product DMO Object **QuantityUnitOfMeasure** field.
* The Product2 DLO field **StockKeepingUnit** maps to the Product DMO Object **ProductSku** field.
* The Product2 DLO field **Type** maps to the Product DMO Object **ProductType** field.
* The Product2 DLO field **ModelYear** maps to the Product DMO Object **ModelYear** field.
* The Product2 DLO field **HarmonizedTariffSchedCode** maps to the Product DMO Object **HarmonizedTariffScheduleCode** field.
* The Product2 DLO field **DiscontinuedDate** maps to the Product DMO Object **DiscontinuedDate** field.
* The Product2 DLO field **EndOfLifeDate** maps to the Product DMO Object **EndOfLifeDateTime** field.
* The Product2 DLO field **ManufacturerPartNumber** maps to the Product DMO Object **ManufacturerPartNumber** field.
* The Product2 DLO field **ProductLineCode** maps to the Product DMO Object **ProductLineCode** field.
* The Product2 DLO field **ModelName** maps to the Product DMO Object **ModelName** field.
* The Product2 DLO field **MakeName** maps to the Product DMO Object **MakeName** field.
* The Product2 DLO field **VersionName** maps to the Product DMO Object **VersionName** field.
* The Product2 DLO field **AvailabilityDate** maps to the Product DMO Object **AvailabilityDate** field.
* The Product2 DLO field **HarmonizedSystemCode** maps to the Product DMO Object **HarmonizedSystemCode** field.
* The Product2 DLO field **UsedFor** maps to the Product DMO Object **UsedFor** field.
* The Product2 DLO field **ManufacturerName** maps to the Product DMO Object **ManufacturerName** field.
* The Product2 DLO field **NationalStockNumber** maps to the Product DMO Object **NationalStockNumber** field.
* The Product2 DLO field **ExternalId** maps to the Product DMO Object **ExternalId** field.
