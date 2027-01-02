---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de473bc302c333850780132df6b314947d9103fe6374961bb66ae6e8f288eba0
title: ForecastingFact DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-forecastingfact_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-forecastingfact_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 167fa42698a61bdd40fd2f7db99791e81a82816d57c2e647600b9909155bc7f7
products:
  - Data 360
---
# ForecastingFact DLO Mappings

The ForecastingFact object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ForecastingFact](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ForecastingFact_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ForecastingFact DMO Object
The ForecastingFact DLO is mapped to the [ForecastingFact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-forecastingfactdmo-dmo.md).


![Mapping diagram for ForecastingFact DLO to ForecastingFact DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ForecastingFact_to_ForecastingFactDmo_def_v3.svg '{"class": "image-lg"}')
* The ForecastingFact DLO field **DataSource** maps to the ForecastingFact DMO Object **DataSourceId** field.
* The ForecastingFact DLO field **DataSourceObject** maps to the ForecastingFact DMO Object **DataSourceObjectId** field.
* The ForecastingFact DLO field **ForecastCategoryName** maps to the ForecastingFact DMO Object **OpportunityForecastCategory** field.
* The ForecastingFact DLO field **ForecastedObjectId** maps to the ForecastingFact DMO Object **ForecastedObjectId** field.
* The ForecastingFact DLO field **ForecastingItemId** maps to the ForecastingFact DMO Object **ForecastingItemId** field.
* The ForecastingFact DLO field **ForecastingTypeId** maps to the ForecastingFact DMO Object **ForecastingTypeId** field.
* The ForecastingFact DLO field **Id** maps to the ForecastingFact DMO Object **Id** field.
* The ForecastingFact DLO field **OpportunityId** maps to the ForecastingFact DMO Object **OpportunityId** field.
* The ForecastingFact DLO field **OwnerId** maps to the ForecastingFact DMO Object **OwnerId** field.
* The ForecastingFact DLO field **PeriodId** maps to the ForecastingFact DMO Object **BusinessPeriodId** field.
* The ForecastingFact DLO field **TargetValue** maps to the ForecastingFact DMO Object **TargetValueNumber** field.
* The ForecastingFact DLO field **Territory2Id** maps to the ForecastingFact DMO Object **SalesTerritoryId** field.
