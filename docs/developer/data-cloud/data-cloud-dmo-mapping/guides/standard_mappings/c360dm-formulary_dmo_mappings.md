---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07dc65723c0862276f856df05678c690a449ed5e92c006dee3e03321857c31aa
title: Formulary DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-formulary_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-formulary_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a1a0a5ff7b86a6870495d871ffcced7d08b155f0065334b6f19e6f41eb81de4
products:
  - Data 360
---
# Formulary DLO Mappings

The Formulary object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Formulary](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Formulary_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Formulary DMO Object
The Formulary DLO is mapped to the [Formulary DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-formularydmo-dmo.md).


![Mapping diagram for Formulary DLO to Formulary DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Formulary_to_FormularyDmo_def_v3.svg '{"class": "image-lg"}')
* The Formulary DLO field **Id** maps to the Formulary DMO Object **Id** field.
* The Formulary DLO field **ReferenceRecord** maps to the Formulary DMO Object **ReferenceRecordId** field.
* The Formulary DLO field **Reference_Record_Object** maps to the Formulary DMO Object **ReferenceRecordObject** field.
* The Formulary DLO field **FormularyType** maps to the Formulary DMO Object **Type** field.
* The Formulary DLO field **Status** maps to the Formulary DMO Object **Status** field.
* The Formulary DLO field **Effective_Start_Date** maps to the Formulary DMO Object **EffectiveStartDate** field.
* The Formulary DLO field **Effective_End_Date** maps to the Formulary DMO Object **EffectiveEndDate** field.
* The Formulary DLO field **DataSource** maps to the Formulary DMO Object **DataSourceId** field.
* The Formulary DLO field **DataSourceObject** maps to the Formulary DMO Object **DataSourceObjectId** field.
