---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb147cc695d0a233b86e2779559b23af4a82fae114153098058eee619687c14c
title: RegulatoryCodeUse DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-regulatorycodeuse_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-regulatorycodeuse_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c214ec3a0974223f4d24db90c3c57f2b74ba74b5824d57d5063df9f3bb754bb0
products:
  - Data 360
---
# RegulatoryCodeUse DLO Mappings

The RegulatoryCodeUse object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for RegulatoryCodeUse](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/RegulatoryCodeUse_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the RegulatoryCodeRelation DMO Object
The RegulatoryCodeUse DLO is mapped to the [RegulatoryCodeRelation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-regulatorycoderelationdmo-dmo.md).


![Mapping diagram for RegulatoryCodeUse DLO to RegulatoryCodeRelation DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/RegulatoryCodeUse_to_RegulatoryCodeRelationDmo_def_v3.svg '{"class": "image-lg"}')
* The RegulatoryCodeUse DLO field **DataSourceObject** maps to the RegulatoryCodeRelation DMO Object **DataSourceObjectId** field.
* The RegulatoryCodeUse DLO field **DataSource** maps to the RegulatoryCodeRelation DMO Object **DataSourceId** field.
* The RegulatoryCodeUse DLO field **Id** maps to the RegulatoryCodeRelation DMO Object **Id** field.
* The RegulatoryCodeUse DLO field **Name** maps to the RegulatoryCodeRelation DMO Object **NameInterfaceField** field.
* The RegulatoryCodeUse DLO field **ReferenceObjectId** maps to the RegulatoryCodeRelation DMO Object **ReferenceObjectId** field.
* The RegulatoryCodeUse DLO field **RegulatoryCodeId** maps to the RegulatoryCodeRelation DMO Object **RegulatoryCodeId** field.
