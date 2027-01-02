---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d343ce08375f1485bf8d7169828938a08eb0dcca71733c1b94b4a2cfdc907a6
title: ViolationTypeUse DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-violationtypeuse_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-violationtypeuse_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 405d01f2b1c2156acb463eb052c72f242557046a1517c486c26c388bd449f51e
products:
  - Data 360
---
# ViolationTypeUse DLO Mappings

The ViolationTypeUse object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ViolationTypeUse](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ViolationTypeUse_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ViolationTypeRelation DMO Object
The ViolationTypeUse DLO is mapped to the [ViolationTypeRelation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-violationtyperelationdmo-dmo.md).


![Mapping diagram for ViolationTypeUse DLO to ViolationTypeRelation DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ViolationTypeUse_to_ViolationTypeRelationDmo_def_v3.svg '{"class": "image-lg"}')
* The ViolationTypeUse DLO field **DataSourceObject** maps to the ViolationTypeRelation DMO Object **DataSourceObjectId** field.
* The ViolationTypeUse DLO field **DataSource** maps to the ViolationTypeRelation DMO Object **DataSourceId** field.
* The ViolationTypeUse DLO field **Id** maps to the ViolationTypeRelation DMO Object **Id** field.
* The ViolationTypeUse DLO field **Name** maps to the ViolationTypeRelation DMO Object **NameInterfaceField** field.
* The ViolationTypeUse DLO field **ReferenceObjectId** maps to the ViolationTypeRelation DMO Object **ReferenceObjectId** field.
* The ViolationTypeUse DLO field **ViolationTypeId** maps to the ViolationTypeRelation DMO Object **ViolationTypeId** field.
