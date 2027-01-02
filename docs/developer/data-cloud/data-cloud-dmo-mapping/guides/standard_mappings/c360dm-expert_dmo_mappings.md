---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1721733b5f88eb2ba16958524a84220a4555a25866bfda743727459d8acdc39
title: Expert DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-expert_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-expert_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea5a1267208430247b644f17d41ecd5449fbfaf20d0c0050afe6d2fe1c018480
products:
  - Data 360
---
# Expert DLO Mappings

The Expert object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Expert](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Expert_obj_mappings_v2.svg '{"class": "image-lg"}')

## Mappings to the Expert DMO Object
The Expert DLO is mapped to the [Expert DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-expertdmo-dmo.md).


![Mapping diagram for Expert DLO to Expert DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Expert_to_ExpertDmo_def_v2.svg '{"class": "image-lg"}')
* The Expert DLO field **Id** maps to the Expert DMO Object **Id** field.
* The Expert DLO field **DataSource** maps to the Expert DMO Object **DataSourceId** field.
* The Expert DLO field **DataSourceObject** maps to the Expert DMO Object **DataSourceObjectId** field.
* The Expert DLO field **Name** maps to the Expert DMO Object **ExpertName** field.
* The Expert DLO field **AccountId** maps to the Expert DMO Object **AccountId** field.
* The Expert DLO field **PrimaryOrganizationId** maps to the Expert DMO Object **PrimaryOrganizationId** field.
* The Expert DLO field **Status** maps to the Expert DMO Object **Status** field.
* The Expert DLO field **EvaluationStatus** maps to the Expert DMO Object **EvaluationStatus** field.
* The Expert DLO field **Type** maps to the Expert DMO Object **Type** field.
* The Expert DLO field **SourceSystem** maps to the Expert DMO Object **SourceSystemName** field.
* The Expert DLO field **SourceSystemIdentifier** maps to the Expert DMO Object **SourceSystemIdentifier** field.
* The Expert DLO field **AdditionalInformation** maps to the Expert DMO Object **AdditionalInformationText** field.
* The Expert DLO field **IsActive_boolean** maps to the Expert DMO Object **IsActive** field.
