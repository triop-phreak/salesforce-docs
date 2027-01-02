---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38ab264d99ef058c8f96a26c62df20763f49b972e81c242d9f4efd58e3a23268
title: AssetContactParticipant DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-assetcontactparticipant_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-assetcontactparticipant_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ace2ca63c5e6fa83f12ab72ddde27294825a82b3c2e98063d17fcbdfca7fc8f
products:
  - Data 360
---
# AssetContactParticipant DLO Mappings

The AssetContactParticipant object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for AssetContactParticipant](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AssetContactParticipant_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the AssetParticipant DMO Object
The AssetContactParticipant DLO is mapped to the [AssetParticipant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-assetparticipantdmo-dmo.md).


![Mapping diagram for AssetContactParticipant DLO to AssetParticipant DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AssetContactParticipant_to_AssetParticipantDmo_def_v3.svg '{"class": "image-lg"}')
* The AssetContactParticipant DLO field **AssetId** maps to the AssetParticipant DMO Object **AssetId** field.
* The AssetContactParticipant DLO field **ContactId** maps to the AssetParticipant DMO Object **ParticipantId** field.
* The AssetContactParticipant DLO field **DataSource** maps to the AssetParticipant DMO Object **DataSourceId** field.
* The AssetContactParticipant DLO field **DataSourceObject** maps to the AssetParticipant DMO Object **DataSourceObjectId** field.
* The AssetContactParticipant DLO field **EffectiveEndDate** maps to the AssetParticipant DMO Object **ToDate** field.
* The AssetContactParticipant DLO field **EffectiveStartDate** maps to the AssetParticipant DMO Object **FromDate** field.
* The AssetContactParticipant DLO field **Id** maps to the AssetParticipant DMO Object **Id** field.
* The AssetContactParticipant DLO field **StakeholderRole** maps to the AssetParticipant DMO Object **ParticipantRole** field.
