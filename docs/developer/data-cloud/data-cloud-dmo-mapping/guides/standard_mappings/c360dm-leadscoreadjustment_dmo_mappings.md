---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f630ccfbe7f01501b73e673264a7c1bd6659453b046f4300b2b82efcbba04fc
title: LeadScoreAdjustment DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-leadscoreadjustment_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-leadscoreadjustment_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 991a6a057ad336450ae19671238c5863898d49b36f8b5e96db2a6d870151c2f3
products:
  - Data 360
---
# LeadScoreAdjustment DLO Mappings

The LeadScoreAdjustment object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for LeadScoreAdjustment](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/LeadScoreAdjustment_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the IndividualScoreAdjustment DMO Object
The LeadScoreAdjustment DLO is mapped to the [IndividualScoreAdjustment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-individualscoreadjustmentdmo-dmo.md).


![Mapping diagram for LeadScoreAdjustment DLO to IndividualScoreAdjustment DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/LeadScoreAdjustment_to_IndividualScoreAdjustmentDmo_def_v3.svg '{"class": "image-lg"}')
* The LeadScoreAdjustment DLO field **Id** maps to the IndividualScoreAdjustment DMO Object **Id** field.
* The LeadScoreAdjustment DLO field **LeadId** maps to the IndividualScoreAdjustment DMO Object **SourceRecordIdentifier** field.
* The LeadScoreAdjustment DLO field **SourceRecordType** maps to the IndividualScoreAdjustment DMO Object **SourceRecordType** field.
* The LeadScoreAdjustment DLO field **ScoringModelIdentifier** maps to the IndividualScoreAdjustment DMO Object **ScoringModelIdentifier** field.
* The LeadScoreAdjustment DLO field **AdjustmentType** maps to the IndividualScoreAdjustment DMO Object **AdjustmentType** field.
* The LeadScoreAdjustment DLO field **AdjustmentValue** maps to the IndividualScoreAdjustment DMO Object **AdjustmentNumber** field.
* The LeadScoreAdjustment DLO field **EffectiveDateTime** maps to the IndividualScoreAdjustment DMO Object **EffectiveDateTime** field.
* The LeadScoreAdjustment DLO field **AdjustmentSourceType** maps to the IndividualScoreAdjustment DMO Object **AdjustmentSourceType** field.
* The LeadScoreAdjustment DLO field **SourceFlow** maps to the IndividualScoreAdjustment DMO Object **SourceFlowIdentifier** field.
* The LeadScoreAdjustment DLO field **ScoreDimension** maps to the IndividualScoreAdjustment DMO Object **ScoreDimensionType** field.
* The LeadScoreAdjustment DLO field **ContextObjectIdentifier** maps to the IndividualScoreAdjustment DMO Object **ContextObjectIdentifier** field.
* The LeadScoreAdjustment DLO field **ContextObjectType** maps to the IndividualScoreAdjustment DMO Object **ContextObjectType** field.
* The LeadScoreAdjustment DLO field **DataSource** maps to the IndividualScoreAdjustment DMO Object **DataSourceId** field.
* The LeadScoreAdjustment DLO field **DataSourceObject** maps to the IndividualScoreAdjustment DMO Object **DataSourceObjectId** field.
