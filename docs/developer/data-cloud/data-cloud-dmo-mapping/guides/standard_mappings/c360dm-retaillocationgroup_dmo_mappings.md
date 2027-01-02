---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88be105ebb1c61e09490f5bcfa8c0f494a6a2da262ec53996d13dd43fcca38d4
title: RetailLocationGroup DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-retaillocationgroup_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-retaillocationgroup_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72ff31eac44001b4b69eb971bc84e515baef8d2bd25d8e1824c01c5c51cb2a0d
products:
  - Data 360
---
# RetailLocationGroup DLO Mappings

The RetailLocationGroup object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for RetailLocationGroup](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/RetailLocationGroup_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the RetailStoreGroup DMO Object
The RetailLocationGroup DLO is mapped to the [RetailStoreGroup DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-retailstoregroupdmo-dmo.md).


![Mapping diagram for RetailLocationGroup DLO to RetailStoreGroup DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/RetailLocationGroup_to_RetailStoreGroupDmo_def_v3.svg '{"class": "image-lg"}')
* The RetailLocationGroup DLO field **DataSourceObject** maps to the RetailStoreGroup DMO Object **DataSourceObjectId** field.
* The RetailLocationGroup DLO field **DataSource** maps to the RetailStoreGroup DMO Object **DataSourceId** field.
* The RetailLocationGroup DLO field **Id** maps to the RetailStoreGroup DMO Object **Id** field.
* The RetailLocationGroup DLO field **Name** maps to the RetailStoreGroup DMO Object **NameInterfaceField** field.
