---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17317eb379d5610c69231547885df71e8400284e9dc9071f9094a192b5a51363
title: Examination DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-examination_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-examination_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6dc6dbf00dca2f1ba9080f0f1b1f8433c84aadc4b6e6163d60da319e455ae5ed
products:
  - Data 360
---
# Examination DLO Mappings

The Examination object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Examination](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Examination_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Examination DMO Object
The Examination DLO is mapped to the [Examination DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-examinationdmo-dmo.md).


![Mapping diagram for Examination DLO to Examination DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Examination_to_ExaminationDmo_def_v3.svg '{"class": "image-lg"}')
* The Examination DLO field **DataSource** maps to the Examination DMO Object **DataSourceId** field.
* The Examination DLO field **DataSourceObject** maps to the Examination DMO Object **DataSourceObjectId** field.
* The Examination DLO field **Description** maps to the Examination DMO Object **Description** field.
* The Examination DLO field **Id** maps to the Examination DMO Object **Id** field.
* The Examination DLO field **Name** maps to the Examination DMO Object **ExaminationName** field.
