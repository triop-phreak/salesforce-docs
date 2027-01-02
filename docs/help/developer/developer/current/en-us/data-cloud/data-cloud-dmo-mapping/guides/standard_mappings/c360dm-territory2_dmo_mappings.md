---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c1bdd2ba300c2e5bb5ec78da567689778957b2b2061251cc202eeda0aaafa5d
title: Territory2 DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-territory2_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-territory2_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f57e6b4354ba1cf975e2d8578ff5e5e22b0eeda596ba96c6a225e4d673f6f39e
products:
  - Data 360
---
# Territory2 DLO Mappings

The Territory2 object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Territory2](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Territory2_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the SalesTerritory DMO Object
The Territory2 DLO is mapped to the [SalesTerritory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-salesterritorydmo-dmo.md).


![Mapping diagram for Territory2 DLO to SalesTerritory DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Territory2_to_SalesTerritoryDmo_def_v3.svg '{"class": "image-lg"}')
* The Territory2 DLO field **Id** maps to the SalesTerritory DMO Object **Id** field.
* The Territory2 DLO field **Name** maps to the SalesTerritory DMO Object **NameInterfaceField** field.
* The Territory2 DLO field **ForecastUserId** maps to the SalesTerritory DMO Object **ForecastUserId** field.
* The Territory2 DLO field **ParentTerritory2Id** maps to the SalesTerritory DMO Object **ParentTerritoryId** field.
* The Territory2 DLO field **Description** maps to the SalesTerritory DMO Object **TerritoryDescription** field.
* The Territory2 DLO field **Territory2ModelId** maps to the SalesTerritory DMO Object **TerritoryModelId** field.
* The Territory2 DLO field **DeveloperName** maps to the SalesTerritory DMO Object **DeveloperName** field.
* The Territory2 DLO field **Territory2TypeId** maps to the SalesTerritory DMO Object **TerritoryType** field.
* The Territory2 DLO field **DataSource** maps to the SalesTerritory DMO Object **DataSourceId** field.
* The Territory2 DLO field **DataSourceObject** maps to the SalesTerritory DMO Object **DataSourceObjectId** field.
