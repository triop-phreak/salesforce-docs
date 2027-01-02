---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be12fd4a8980d8056b80ab847b11908924a1150597a55b0673d4045cc37d8ee3
title: ApplicationFormParticipant DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-applicationformparticipant_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-applicationformparticipant_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acca6424e239ee85421d42044065546c3c39aa4c66d483ba957162116f7f2691
products:
  - Data 360
---
# ApplicationFormParticipant DLO Mappings

The ApplicationFormParticipant object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ApplicationFormParticipant](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ApplicationFormParticipant_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ApplicationParticipant DMO Object
The ApplicationFormParticipant DLO is mapped to the [ApplicationParticipant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-applicationparticipantdmo-dmo.md).


![Mapping diagram for ApplicationFormParticipant DLO to ApplicationParticipant DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ApplicationFormParticipant_to_ApplicationParticipantDmo_def_v3.svg '{"class": "image-lg"}')
* The ApplicationFormParticipant DLO field **ApplicationFormId** maps to the ApplicationParticipant DMO Object **ApplicationId** field.
* The ApplicationFormParticipant DLO field **Comments** maps to the ApplicationParticipant DMO Object **CommentsText** field.
* The ApplicationFormParticipant DLO field **DataSource** maps to the ApplicationParticipant DMO Object **DataSourceId** field.
* The ApplicationFormParticipant DLO field **DataSourceObject** maps to the ApplicationParticipant DMO Object **DataSourceObjectId** field.
* The ApplicationFormParticipant DLO field **Id** maps to the ApplicationParticipant DMO Object **Id** field.
* The ApplicationFormParticipant DLO field **Mapped_Is_Active** maps to the ApplicationParticipant DMO Object **IsActive** field.
* The ApplicationFormParticipant DLO field **Name** maps to the ApplicationParticipant DMO Object **NameInterfaceField** field.
* The ApplicationFormParticipant DLO field **ParticipantId** maps to the ApplicationParticipant DMO Object **ParticipantId** field.
* The ApplicationFormParticipant DLO field **ParticipantRoleId** maps to the ApplicationParticipant DMO Object **ParticipantRole** field.
