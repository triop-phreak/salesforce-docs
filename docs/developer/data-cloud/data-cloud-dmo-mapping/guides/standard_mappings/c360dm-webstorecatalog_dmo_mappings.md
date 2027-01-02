---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79536e2e72660f04751fedee4ff2c25f241ed12eda8e33ddf040f469562ddc62
title: WebStoreCatalog DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-webstorecatalog_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-webstorecatalog_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad0237c2d8281be0e7e4d03e66560c1e128762fa2d360c6dfdc9e13487038196
products:
  - Data 360
---
# WebStoreCatalog DLO Mappings

The WebStoreCatalog object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for WebStoreCatalog](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/WebStoreCatalog_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the WebStoreProductCatalog DMO Object
The WebStoreCatalog DLO is mapped to the [WebStoreProductCatalog DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-webstoreproductcatalogdmo-dmo.md).


![Mapping diagram for WebStoreCatalog DLO to WebStoreProductCatalog DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/WebStoreCatalog_to_WebStoreProductCatalogDmo_def_v3.svg '{"class": "image-lg"}')
* The WebStoreCatalog DLO field **Id** maps to the WebStoreProductCatalog DMO Object **Id** field.
* The WebStoreCatalog DLO field **SalesStoreId** maps to the WebStoreProductCatalog DMO Object **WebstoreId** field.
* The WebStoreCatalog DLO field **DataSource** maps to the WebStoreProductCatalog DMO Object **DataSourceId** field.
* The WebStoreCatalog DLO field **ProductCatalogId** maps to the WebStoreProductCatalog DMO Object **ProductCatalogId** field.
* The WebStoreCatalog DLO field **Name** maps to the WebStoreProductCatalog DMO Object **NameInterfaceField** field.
* The WebStoreCatalog DLO field **DataSourceObject** maps to the WebStoreProductCatalog DMO Object **DataSourceObjectId** field.
