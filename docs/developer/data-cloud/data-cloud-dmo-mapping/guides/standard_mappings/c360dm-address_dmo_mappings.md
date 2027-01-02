---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d1d0b40d01097399a754e89b7257b0f8dd8056b2a1563fc95229a239ed62ad1
title: Address DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-address_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-address_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43e03d08538d1c2cdd5cff09eae81c5ffc0c86d0dcbd4ea1144c405a58112ebb
products:
  - Data 360
---
# Address DLO Mappings

The Address object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Address](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Address_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Address DMO Object
The Address DLO is mapped to the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-addressdmo-dmo.md).


![Mapping diagram for Address DLO to Address DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Address_to_AddressDmo_def_v3.svg '{"class": "image-lg"}')
* The Address DLO field **AddressType** maps to the Address DMO Object **AddressType** field.
* The Address DLO field **DataSource** maps to the Address DMO Object **DataSourceId** field.
* The Address DLO field **DataSourceObject** maps to the Address DMO Object **DataSourceObjectId** field.
* The Address DLO field **Description** maps to the Address DMO Object **Description** field.
* The Address DLO field **Id** maps to the Address DMO Object **Id** field.
* The Address DLO field **Name** maps to the Address DMO Object **AddressName** field.
* The Address DLO field **Latitude** maps to the Address DMO Object **Latitude** field.
* The Address DLO field **Longitude** maps to the Address DMO Object **Longitude** field.
* The Address DLO field **PostalCode** maps to the Address DMO Object **PostalCode** field.
* The Address DLO field **CountryCode** maps to the Address DMO Object **CountryCode** field.
