---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb58e4932d09d87ff21898f6f49b434fb06b86e95fd188c1bc343e0574125735
title: BoardCertification DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-boardcertification_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-boardcertification_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a922fea9d3058cf800ccf03af39cfb0fb4d2def54d8784eff6ad390243d1c7e4
products:
  - Data 360
---
# BoardCertification DLO Mappings

The BoardCertification object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for BoardCertification](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/BoardCertification_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the PartyBoardCertification DMO Object
The BoardCertification DLO is mapped to the [PartyBoardCertification DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-partyboardcertificationdmo-dmo.md).


![Mapping diagram for BoardCertification DLO to PartyBoardCertification DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/BoardCertification_to_PartyBoardCertificationDmo_def_v3.svg '{"class": "image-lg"}')
* The BoardCertification DLO field **AccountId** maps to the PartyBoardCertification DMO Object **ReceivingPartyId** field.
* The BoardCertification DLO field **BoardName** maps to the PartyBoardCertification DMO Object **BoardName** field.
* The BoardCertification DLO field **CertificationType** maps to the PartyBoardCertification DMO Object **PartyBoardCertificationType** field.
* The BoardCertification DLO field **DataSourceObject** maps to the PartyBoardCertification DMO Object **DataSourceObjectId** field.
* The BoardCertification DLO field **DataSource** maps to the PartyBoardCertification DMO Object **DataSourceId** field.
* The BoardCertification DLO field **Id** maps to the PartyBoardCertification DMO Object **Id** field.
* The BoardCertification DLO field **SfdcOrganizationId** maps to the PartyBoardCertification DMO Object **IssuingPartyId** field.
* The BoardCertification DLO field **Status** maps to the PartyBoardCertification DMO Object **PartyBoardCertificationStatus** field.
* The BoardCertification DLO field **TerminationReason** maps to the PartyBoardCertification DMO Object **TerminationReason** field.
