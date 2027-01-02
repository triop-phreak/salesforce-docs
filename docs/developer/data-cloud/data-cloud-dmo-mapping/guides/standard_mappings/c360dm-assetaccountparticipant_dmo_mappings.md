---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3164f1e353de93421ce8ca92a85c894a463045d737169eaad87333c9783341e
title: AssetAccountParticipant DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-assetaccountparticipant_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-assetaccountparticipant_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 286970789a008072fca05c383c783703a8d2a3e7de979614bebb481b61b1fd05
products:
  - Data 360
---
# AssetAccountParticipant DLO Mappings

The AssetAccountParticipant object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for AssetAccountParticipant](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AssetAccountParticipant_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the AssetParticipant DMO Object
The AssetAccountParticipant DLO is mapped to the [AssetParticipant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-assetparticipantdmo-dmo.md).


![Mapping diagram for AssetAccountParticipant DLO to AssetParticipant DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AssetAccountParticipant_to_AssetParticipantDmo_def_v3.svg '{"class": "image-lg"}')
* The AssetAccountParticipant DLO field **AccountId** maps to the AssetParticipant DMO Object **ParticipantId** field.
* The AssetAccountParticipant DLO field **AssetId** maps to the AssetParticipant DMO Object **AssetId** field.
* The AssetAccountParticipant DLO field **DataSource** maps to the AssetParticipant DMO Object **DataSourceId** field.
* The AssetAccountParticipant DLO field **DataSourceObject** maps to the AssetParticipant DMO Object **DataSourceObjectId** field.
* The AssetAccountParticipant DLO field **EffectiveEndDate** maps to the AssetParticipant DMO Object **ToDate** field.
* The AssetAccountParticipant DLO field **EffectiveStartDate** maps to the AssetParticipant DMO Object **FromDate** field.
* The AssetAccountParticipant DLO field **Id** maps to the AssetParticipant DMO Object **Id** field.
* The AssetAccountParticipant DLO field **StakeholderRole** maps to the AssetParticipant DMO Object **ParticipantRole** field.
