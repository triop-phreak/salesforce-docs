---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ace48e1f009ac9cd149a967c0d9b108fd5e95cd498362dc042edcb85d55c665a
title: Award DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-award_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-award_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c0d23f521e756d44401bb1ad0bda8824c108d2c4f2917495168149d2bc63bb6
products:
  - Data 360
---
# Award DLO Mappings

The Award object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Award](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Award_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the PartyAward DMO Object
The Award DLO is mapped to the [PartyAward DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-partyawarddmo-dmo.md).


![Mapping diagram for Award DLO to PartyAward DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Award_to_PartyAwardDmo_def_v3.svg '{"class": "image-lg"}')
* The Award DLO field **AwardDate** maps to the PartyAward DMO Object **AwardDate** field.
* The Award DLO field **AwardedBy** maps to the PartyAward DMO Object **IssuingPartyId** field.
* The Award DLO field **DataSourceObject** maps to the PartyAward DMO Object **DataSourceObjectId** field.
* The Award DLO field **DataSource** maps to the PartyAward DMO Object **DataSourceId** field.
* The Award DLO field **Id** maps to the PartyAward DMO Object **Id** field.
* The Award DLO field **Identifier** maps to the PartyAward DMO Object **AwardIdentifier** field.
* The Award DLO field **Mapped_Is_Active** maps to the PartyAward DMO Object **IsActive** field.
* The Award DLO field **Status** maps to the PartyAward DMO Object **AwardStatus** field.
* The Award DLO field **VerificationStatus** maps to the PartyAward DMO Object **AwardVerificationStatus** field.
* The Award DLO field **VerifiedDate** maps to the PartyAward DMO Object **VerifiedDate** field.
