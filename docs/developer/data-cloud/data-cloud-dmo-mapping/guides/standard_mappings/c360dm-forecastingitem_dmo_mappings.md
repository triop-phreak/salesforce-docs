---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13275f2af39be29f8256e64285273e8932d70691138ccbbc17d14f11ced74910
title: ForecastingItem DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-forecastingitem_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-forecastingitem_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef742a0e3e42d534edab81a0baeb415cdd27ec10aa3dfb67afc39c3c960fcc81
products:
  - Data 360
---
# ForecastingItem DLO Mappings

The ForecastingItem object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ForecastingItem](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ForecastingItem_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ForecastingItem DMO Object
The ForecastingItem DLO is mapped to the [ForecastingItem DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-forecastingitemdmo-dmo.md).


![Mapping diagram for ForecastingItem DLO to ForecastingItem DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ForecastingItem_to_ForecastingItemDmo_def_v3.svg '{"class": "image-lg"}')
* The ForecastingItem DLO field **DataSource** maps to the ForecastingItem DMO Object **DataSourceId** field.
* The ForecastingItem DLO field **DataSourceObject** maps to the ForecastingItem DMO Object **DataSourceObjectId** field.
* The ForecastingItem DLO field **Id** maps to the ForecastingItem DMO Object **Id** field.
* The ForecastingItem DLO field **ForecastCategoryName** maps to the ForecastingItem DMO Object **NameInterfaceField** field.
* The ForecastingItem DLO field **ForecastingItemCategory** maps to the ForecastingItem DMO Object **ForecastingItemCategory** field.
* The ForecastingItem DLO field **ForecastingTypeId** maps to the ForecastingItem DMO Object **ForecastingTypeId** field.
* The ForecastingItem DLO field **OwnerId** maps to the ForecastingItem DMO Object **OwnerId** field.
* The ForecastingItem DLO field **Territory2Id** maps to the ForecastingItem DMO Object **SalesTerritoryId** field.
* The ForecastingItem DLO field **PeriodId** maps to the ForecastingItem DMO Object **BusinessPeriodId** field.
* The ForecastingItem DLO field **ProductFamily** maps to the ForecastingItem DMO Object **ProductFamily** field.
* The ForecastingItem DLO field **ForecastingGroupItemId** maps to the ForecastingItem DMO Object **ForecastingGroupItemId** field.
* The ForecastingItem DLO field **Fmla_IsAmount_Boolean** maps to the ForecastingItem DMO Object **IsAmount** field.
* The ForecastingItem DLO field **Fmla_IsQuantity_Boolean** maps to the ForecastingItem DMO Object **IsQuantity** field.
* The ForecastingItem DLO field **Fmla_HasAdjustment_Boolean** maps to the ForecastingItem DMO Object **HasAdjustment** field.
* The ForecastingItem DLO field **Fmla_HasOwnerAdjustment_Boolean** maps to the ForecastingItem DMO Object **HasOwnerAdjustment** field.
* The ForecastingItem DLO field **OwnerOnlyQuantity** maps to the ForecastingItem DMO Object **OwnerOnlyQuantity** field.
* The ForecastingItem DLO field **QuantityWithoutAdjustments** maps to the ForecastingItem DMO Object **WithoutAdjustmentsQuantity** field.
* The ForecastingItem DLO field **QuantityWithoutManagerAdjustment** maps to the ForecastingItem DMO Object **WithoutManagerAdjustmentQuantity** field.
* The ForecastingItem DLO field **QuantityWithoutOwnerAdjustment** maps to the ForecastingItem DMO Object **WithoutOwnerAdjustmentQuantity** field.
* The ForecastingItem DLO field **SystemModstamp** maps to the ForecastingItem DMO Object **SystemModstamp** field.
* The ForecastingItem DLO field **Fmla_ForecastAmount_Currency** maps to the ForecastingItem DMO Object **ForecastAmt** field.
* The ForecastingItem DLO field **Fmla_AmountWithoutOwnerAdjustment_Currency** maps to the ForecastingItem DMO Object **WithoutOwnerAdjustmentAmt** field.
* The ForecastingItem DLO field **Fmla_AmountWithoutAdjustments_Currency** maps to the ForecastingItem DMO Object **WithoutAdjustmentsAmt** field.
* The ForecastingItem DLO field **Fmla_AmountWithoutManagerAdjustment_Currency** maps to the ForecastingItem DMO Object **WithoutManagerAdjustmentAmt** field.
