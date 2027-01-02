---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35cd9fc0e0dd7fd1c75fd345382e02b6da4f6fadf789f8ef2aa1bd12b1559670
title: GeoCountry DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-geocountry_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-geocountry_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa7c119e561c2ea0f0c8de5c8497ca457f80ce127291f931d8a68795d85c7902
products:
  - Data 360
---
# GeoCountry DLO Mappings

The GeoCountry object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for GeoCountry](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/GeoCountry_obj_mappings_v2.svg '{"class": "image-lg"}')

## Mappings to the Country DMO Object
The GeoCountry DLO is mapped to the [Country DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-countrydmo-dmo.md).


![Mapping diagram for GeoCountry DLO to Country DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/GeoCountry_to_CountryDmo_def_v2.svg '{"class": "image-lg"}')
* The GeoCountry DLO field **Id** maps to the Country DMO Object **Id** field.
* The GeoCountry DLO field **DataSource** maps to the Country DMO Object **DataSourceId** field.
* The GeoCountry DLO field **DataSourceObject** maps to the Country DMO Object **DataSourceObjectId** field.
* The GeoCountry DLO field **Description** maps to the Country DMO Object **Description** field.
* The GeoCountry DLO field **IsoCode** maps to the Country DMO Object **IsoCode** field.
