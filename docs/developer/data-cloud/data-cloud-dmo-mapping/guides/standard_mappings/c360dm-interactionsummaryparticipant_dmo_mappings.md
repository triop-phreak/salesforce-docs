---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78e37d49f5525822cbd203407a0855c2f12ceaafa48af31f3234b6c99e0f4f5d
title: InteractionSummaryParticipant DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-interactionsummaryparticipant_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-interactionsummaryparticipant_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30e364a3b7fbaa142bff3252444ffc28377e07129487544fa4c90ea282262a6a
products:
  - Data 360
---
# InteractionSummaryParticipant DLO Mappings

The InteractionSummaryParticipant object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for InteractionSummaryParticipant](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/InteractionSummaryParticipant_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ConvChnlEngmtSummaryPtcp DMO Object
The InteractionSummaryParticipant DLO is mapped to the [ConvChnlEngmtSummaryPtcp DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-convchnlengmtsummaryptcpdmo-dmo.md).


![Mapping diagram for InteractionSummaryParticipant DLO to ConvChnlEngmtSummaryPtcp DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/InteractionSummaryParticipant_to_ConvChnlEngmtSummaryPtcpDmo_def_v3.svg '{"class": "image-lg"}')
* The InteractionSummaryParticipant DLO field **Comments** maps to the ConvChnlEngmtSummaryPtcp DMO Object **CommentsText** field.
* The InteractionSummaryParticipant DLO field **DataSource** maps to the ConvChnlEngmtSummaryPtcp DMO Object **DataSourceId** field.
* The InteractionSummaryParticipant DLO field **DataSourceObject** maps to the ConvChnlEngmtSummaryPtcp DMO Object **DataSourceObjectId** field.
* The InteractionSummaryParticipant DLO field **Id** maps to the ConvChnlEngmtSummaryPtcp DMO Object **Id** field.
* The InteractionSummaryParticipant DLO field **InteractionSummaryId** maps to the ConvChnlEngmtSummaryPtcp DMO Object **ConvChnlEngmtSummaryId** field.
* The InteractionSummaryParticipant DLO field **Mapped_Is_Active** maps to the ConvChnlEngmtSummaryPtcp DMO Object **IsActive** field.
* The InteractionSummaryParticipant DLO field **Name** maps to the ConvChnlEngmtSummaryPtcp DMO Object **NameInterfaceField** field.
* The InteractionSummaryParticipant DLO field **ParticipantId** maps to the ConvChnlEngmtSummaryPtcp DMO Object **ParticipantId** field.
* The InteractionSummaryParticipant DLO field **ParticipantRoleId** maps to the ConvChnlEngmtSummaryPtcp DMO Object **ParticipantRoleText** field.
