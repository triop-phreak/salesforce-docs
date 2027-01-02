---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81c16a8657ab8fc9a7dd4dd925dae565c871e9f316b596ad977b76934e8c5318
title: ForecastingItem__hd DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-forecastingitem__hd_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-forecastingitem__hd_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 285fd27cb259793b03adf777841949420f811649b26e9a5cccc58a3f0ca9a2a8
products:
  - Data 360
---
# ForecastingItem__hd DLO Mappings

The ForecastingItem__hd object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ForecastingItem__hd](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ForecastingItem__hd_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ForecastingItemHistoricalTrend DMO Object
The ForecastingItem__hd DLO is mapped to the [ForecastingItemHistoricalTrend DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-forecastingitemhistoricaltrenddmo-dmo.md).


![Mapping diagram for ForecastingItem__hd DLO to ForecastingItemHistoricalTrend DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ForecastingItem__hd_to_ForecastingItemHistoricalTrendDmo_def_v3.svg '{"class": "image-lg"}')
* The ForecastingItem__hd DLO field **Id** maps to the ForecastingItemHistoricalTrend DMO Object **Id** field.
* The ForecastingItem__hd DLO field **ValidFromDate** maps to the ForecastingItemHistoricalTrend DMO Object **ValidFromDateTime** field.
* The ForecastingItem__hd DLO field **ValidToDate** maps to the ForecastingItemHistoricalTrend DMO Object **ValidToDateTime** field.
* The ForecastingItem__hd DLO field **CreatedDate** maps to the ForecastingItemHistoricalTrend DMO Object **CreatedDate** field.
* The ForecastingItem__hd DLO field **CreatedById** maps to the ForecastingItemHistoricalTrend DMO Object **CreatedById** field.
* The ForecastingItem__hd DLO field **AmountWithoutAdjustments__hpr** maps to the ForecastingItemHistoricalTrend DMO Object **PriorWithoutAdjustmentsAmount** field.
* The ForecastingItem__hd DLO field **AmountWithoutAdjustments__hst** maps to the ForecastingItemHistoricalTrend DMO Object **HistoricalWithoutAdjustmentsAmount** field.
* The ForecastingItem__hd DLO field **AmountWithoutManagerAdjustment__hpr** maps to the ForecastingItemHistoricalTrend DMO Object **PriorWithoutManagerAdjustmentAmount** field.
* The ForecastingItem__hd DLO field **AmountWithoutManagerAdjustment__hst** maps to the ForecastingItemHistoricalTrend DMO Object **HistoricalWithoutManagerAdjAmount** field.
* The ForecastingItem__hd DLO field **ForecastAmount__hpr** maps to the ForecastingItemHistoricalTrend DMO Object **PriorForecastAmount** field.
* The ForecastingItem__hd DLO field **ForecastAmount__hst** maps to the ForecastingItemHistoricalTrend DMO Object **HistoricalForecastAmount** field.
* The ForecastingItem__hd DLO field **OwnerOnlyAmount__hpr** maps to the ForecastingItemHistoricalTrend DMO Object **PriorOwnerOnlyAmount** field.
* The ForecastingItem__hd DLO field **OwnerOnlyAmount__hst** maps to the ForecastingItemHistoricalTrend DMO Object **HistoricalOwnerOnlyAmount** field.
* The ForecastingItem__hd DLO field **SystemModstamp** maps to the ForecastingItemHistoricalTrend DMO Object **SystemModstamp** field.
* The ForecastingItem__hd DLO field **DataSource** maps to the ForecastingItemHistoricalTrend DMO Object **DataSourceId** field.
* The ForecastingItem__hd DLO field **DataSourceObject** maps to the ForecastingItemHistoricalTrend DMO Object **DataSourceObjectId** field.
* The ForecastingItem__hd DLO field **Fmla_AmountWithoutAdjustments_hpr_Currency** maps to the ForecastingItemHistoricalTrend DMO Object **PriorWithoutAdjustmentsAmt** field.
* The ForecastingItem__hd DLO field **Fmla_AmountWithoutAdjustments_hst_Currency** maps to the ForecastingItemHistoricalTrend DMO Object **HistoricalWithoutAdjustmentsAmt** field.
* The ForecastingItem__hd DLO field **Fmla_AmountWithoutManagerAdjustment_hpr_Currency** maps to the ForecastingItemHistoricalTrend DMO Object **PriorWithoutManagerAdjustmentAmt** field.
* The ForecastingItem__hd DLO field **Fmla_AmountWithoutManagerAdjustment_hst_Currency** maps to the ForecastingItemHistoricalTrend DMO Object **HistoricalWithoutManagerAdjAmt** field.
* The ForecastingItem__hd DLO field **Fmla_ForecastAmount_hpr_Currency** maps to the ForecastingItemHistoricalTrend DMO Object **PriorForecastAmt** field.
* The ForecastingItem__hd DLO field **Fmla_ForecastAmount_hst_Currency** maps to the ForecastingItemHistoricalTrend DMO Object **HistoricalForecastAmt** field.
* The ForecastingItem__hd DLO field **Fmla_OwnerOnlyAmount_hpr_Currency** maps to the ForecastingItemHistoricalTrend DMO Object **PriorOwnerOnlyAmt** field.
* The ForecastingItem__hd DLO field **Fmla_OwnerOnlyAmount_hst_Currency** maps to the ForecastingItemHistoricalTrend DMO Object **HistoricalOwnerOnlyAmt** field.
