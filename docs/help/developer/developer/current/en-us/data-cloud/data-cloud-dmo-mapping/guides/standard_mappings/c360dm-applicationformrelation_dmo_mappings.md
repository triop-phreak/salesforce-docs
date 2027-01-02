---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa861cd335ef527db8b249efe52b29ad6cdd41e1d287b369647da8f28acb14b9
title: ApplicationFormRelation DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-applicationformrelation_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-applicationformrelation_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54eebff34016ed994853bb20693ff3e850298614082f30556bf58be40d4cc5e0
products:
  - Data 360
---
# ApplicationFormRelation DLO Mappings

The ApplicationFormRelation object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ApplicationFormRelation](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ApplicationFormRelation_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ApplicationItem DMO Object
The ApplicationFormRelation DLO is mapped to the [ApplicationItem DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-applicationitemdmo-dmo.md).


![Mapping diagram for ApplicationFormRelation DLO to ApplicationItem DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ApplicationFormRelation_to_ApplicationItemDmo_def_v3.svg '{"class": "image-lg"}')
* The ApplicationFormRelation DLO field **ApplicationFormId** maps to the ApplicationItem DMO Object **ApplicationId** field.
* The ApplicationFormRelation DLO field **DataSource** maps to the ApplicationItem DMO Object **DataSourceId** field.
* The ApplicationFormRelation DLO field **DataSourceObject** maps to the ApplicationItem DMO Object **DataSourceObjectId** field.
* The ApplicationFormRelation DLO field **Id** maps to the ApplicationItem DMO Object **Id** field.
* The ApplicationFormRelation DLO field **Name** maps to the ApplicationItem DMO Object **NameInterfaceField** field.
* The ApplicationFormRelation DLO field **ReferenceRecordId** maps to the ApplicationItem DMO Object **ReferenceRecordId** field.
