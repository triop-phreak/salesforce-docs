---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 880cfe5c670e5b14b294cca588a11527d0e05d0a99f971f778bc59b769d5b4fe
title: Participant DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-participant_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-participant_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb4a6b234e35d90b44f62bc1228e3e803491cc48a0d88777cad72e00b038e130
products:
  - Data 360
---
# Participant DLO Mappings

The Participant object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Participant](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Participant_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the EngagementParticipantAppRole DMO Object
The Participant DLO is mapped to the [EngagementParticipantAppRole DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-engagementparticipantapproledmo-dmo.md).


![Mapping diagram for Participant DLO to EngagementParticipantAppRole DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Participant_to_EngagementParticipantAppRoleDmo_def_v3.svg '{"class": "image-lg"}')
* The Participant DLO field **DataSource** maps to the EngagementParticipantAppRole DMO Object **DataSourceId** field.
* The Participant DLO field **Id** maps to the EngagementParticipantAppRole DMO Object **Id** field.
* The Participant DLO field **ParticipantAppType** maps to the EngagementParticipantAppRole DMO Object **ParticipantId** field.
* The Participant DLO field **DataSourceObject** maps to the EngagementParticipantAppRole DMO Object **DataSourceObjectId** field.
* The Participant DLO field **ParticipantRole** maps to the EngagementParticipantAppRole DMO Object **EngagementParticipantRole** field.
* The Participant DLO field **ParticipantSubject** maps to the EngagementParticipantAppRole DMO Object **SubjectName** field.
