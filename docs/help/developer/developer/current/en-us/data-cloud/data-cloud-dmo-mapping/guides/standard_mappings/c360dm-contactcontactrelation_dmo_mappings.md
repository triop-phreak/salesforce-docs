---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fa5700dff729c9889e6ac8429b8b8fc4d9142e006a9d92de74cb7164e7f7fc6
title: ContactContactRelation DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-contactcontactrelation_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-contactcontactrelation_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d3afbfa36b5555c3b27d1c7e5591b5a3369c9a640fc59edcb4819fbaef53a79
products:
  - Data 360
---
# ContactContactRelation DLO Mappings

The ContactContactRelation object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ContactContactRelation](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ContactContactRelation_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the PartyRelatedParty DMO Object
The ContactContactRelation DLO is mapped to the [PartyRelatedParty DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-partyrelatedpartydmo-dmo.md).


![Mapping diagram for ContactContactRelation DLO to PartyRelatedParty DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ContactContactRelation_to_PartyRelatedPartyDmo_def_v3.svg '{"class": "image-lg"}')
* The ContactContactRelation DLO field **ContactId** maps to the PartyRelatedParty DMO Object **PartyId** field.
* The ContactContactRelation DLO field **DataSourceObject** maps to the PartyRelatedParty DMO Object **DataSourceObjectId** field.
* The ContactContactRelation DLO field **DataSource** maps to the PartyRelatedParty DMO Object **DataSourceId** field.
* The ContactContactRelation DLO field **HierarchyType** maps to the PartyRelatedParty DMO Object **HierarchyType** field.
* The ContactContactRelation DLO field **Id** maps to the PartyRelatedParty DMO Object **Id** field.
* The ContactContactRelation DLO field **Mapped_Is_Active** maps to the PartyRelatedParty DMO Object **IsActive** field.
* The ContactContactRelation DLO field **RelatedContactId** maps to the PartyRelatedParty DMO Object **RelatedPartyId** field.
