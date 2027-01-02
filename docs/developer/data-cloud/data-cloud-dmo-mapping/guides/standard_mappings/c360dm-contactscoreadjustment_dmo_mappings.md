---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7091be890b6280adb2f6c5e5b01b73cb30c791e6d0fa2b29601ca3db12bf3f0
title: ContactScoreAdjustment DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-contactscoreadjustment_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-contactscoreadjustment_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acd8154c58cfed93029c43798e9209aa2fb8400bcd3f162a13df98be280a859d
products:
  - Data 360
---
# ContactScoreAdjustment DLO Mappings

The ContactScoreAdjustment object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ContactScoreAdjustment](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ContactScoreAdjustment_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the IndividualScoreAdjustment DMO Object
The ContactScoreAdjustment DLO is mapped to the [IndividualScoreAdjustment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-individualscoreadjustmentdmo-dmo.md).


![Mapping diagram for ContactScoreAdjustment DLO to IndividualScoreAdjustment DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ContactScoreAdjustment_to_IndividualScoreAdjustmentDmo_def_v3.svg '{"class": "image-lg"}')
* The ContactScoreAdjustment DLO field **Id** maps to the IndividualScoreAdjustment DMO Object **Id** field.
* The ContactScoreAdjustment DLO field **ContactId** maps to the IndividualScoreAdjustment DMO Object **SourceRecordIdentifier** field.
* The ContactScoreAdjustment DLO field **SourceRecordType** maps to the IndividualScoreAdjustment DMO Object **SourceRecordType** field.
* The ContactScoreAdjustment DLO field **ScoringModelIdentifier** maps to the IndividualScoreAdjustment DMO Object **ScoringModelIdentifier** field.
* The ContactScoreAdjustment DLO field **AdjustmentType** maps to the IndividualScoreAdjustment DMO Object **AdjustmentType** field.
* The ContactScoreAdjustment DLO field **AdjustmentValue** maps to the IndividualScoreAdjustment DMO Object **AdjustmentNumber** field.
* The ContactScoreAdjustment DLO field **EffectiveDateTime** maps to the IndividualScoreAdjustment DMO Object **EffectiveDateTime** field.
* The ContactScoreAdjustment DLO field **AdjustmentSourceType** maps to the IndividualScoreAdjustment DMO Object **AdjustmentSourceType** field.
* The ContactScoreAdjustment DLO field **SourceFlow** maps to the IndividualScoreAdjustment DMO Object **SourceFlowIdentifier** field.
* The ContactScoreAdjustment DLO field **ScoreDimension** maps to the IndividualScoreAdjustment DMO Object **ScoreDimensionType** field.
* The ContactScoreAdjustment DLO field **ContextObjectIdentifier** maps to the IndividualScoreAdjustment DMO Object **ContextObjectIdentifier** field.
* The ContactScoreAdjustment DLO field **ContextObjectType** maps to the IndividualScoreAdjustment DMO Object **ContextObjectType** field.
* The ContactScoreAdjustment DLO field **DataSource** maps to the IndividualScoreAdjustment DMO Object **DataSourceId** field.
* The ContactScoreAdjustment DLO field **DataSourceObject** maps to the IndividualScoreAdjustment DMO Object **DataSourceObjectId** field.
