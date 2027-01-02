---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd2628f2f5fb8ef4a4f294bcee6b128c582b476677a5b6f0ca1b2e37bb177e44
title: UserReaction DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-userreaction_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-userreaction_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b00c16f489cec87e4c4177f0773dff1301e47429bb0e4910c13a63c8b5c57c55
products:
  - Data 360
---
# UserReaction DLO Mappings

The UserReaction object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for UserReaction](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/UserReaction_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the MedicalInsightUserReaction DMO Object
The UserReaction DLO is mapped to the [MedicalInsightUserReaction DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-medicalinsightuserreactiondmo-dmo.md).


![Mapping diagram for UserReaction DLO to MedicalInsightUserReaction DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/UserReaction_to_MedicalInsightUserReactionDmo_def_v3.svg '{"class": "image-lg"}')
* The UserReaction DLO field **Id** maps to the MedicalInsightUserReaction DMO Object **Id** field.
* The UserReaction DLO field **Name** maps to the MedicalInsightUserReaction DMO Object **MedInsightUserReactionName** field.
* The UserReaction DLO field **UserId** maps to the MedicalInsightUserReaction DMO Object **UserId** field.
* The UserReaction DLO field **SourceReferenceRecordId** maps to the MedicalInsightUserReaction DMO Object **MedicalInsightId** field.
* The UserReaction DLO field **Type** maps to the MedicalInsightUserReaction DMO Object **Type** field.
* The UserReaction DLO field **Comment** maps to the MedicalInsightUserReaction DMO Object **Comment** field.
* The UserReaction DLO field **DataSource** maps to the MedicalInsightUserReaction DMO Object **DataSourceId** field.
* The UserReaction DLO field **DataSourceObject** maps to the MedicalInsightUserReaction DMO Object **DataSourceObjectId** field.
