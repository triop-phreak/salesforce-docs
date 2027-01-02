---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a03b09f8b79c46f44f135540b6170d7ea8f00e2b6cae6cd22a38474124744d2
title: PartyRoleRelation DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-partyrolerelation_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-partyrolerelation_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 627d137013cb108122c6503d872d45a829fb89f48308f2dc76441d44d09ec526
products:
  - Data 360
---
# PartyRoleRelation DLO Mappings

The PartyRoleRelation object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for PartyRoleRelation](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PartyRoleRelation_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the PartyRelationshipType DMO Object
The PartyRoleRelation DLO is mapped to the [PartyRelationshipType DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-partyrelationshiptypedmo-dmo.md).


![Mapping diagram for PartyRoleRelation DLO to PartyRelationshipType DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PartyRoleRelation_to_PartyRelationshipTypeDmo_def_v3.svg '{"class": "image-lg"}')
* The PartyRoleRelation DLO field **DataSourceObject** maps to the PartyRelationshipType DMO Object **DataSourceObjectId** field.
* The PartyRoleRelation DLO field **DataSource** maps to the PartyRelationshipType DMO Object **DataSourceId** field.
* The PartyRoleRelation DLO field **Id** maps to the PartyRelationshipType DMO Object **Id** field.
* The PartyRoleRelation DLO field **RelatedInverseRecordId** maps to the PartyRelationshipType DMO Object **RelatedInverseRecordId** field.
* The PartyRoleRelation DLO field **RelatedRoleName** maps to the PartyRelationshipType DMO Object **RelatedPartyRole** field.
* The PartyRoleRelation DLO field **RoleName** maps to the PartyRelationshipType DMO Object **PartyRole** field.
