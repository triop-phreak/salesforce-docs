---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 705c9a0943a5e01253838dbe170b3835c64f6abca02b11bc5e71ee418a28f163
title: OpportunityContactRole DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-opportunitycontactrole_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-opportunitycontactrole_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 605978f383090d7c3dbe8d066a15bd0e2e68e19c7994ad41b47e317b360de14b
products:
  - Data 360
---
# OpportunityContactRole DLO Mappings

The OpportunityContactRole object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for OpportunityContactRole](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OpportunityContactRole_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the OpportunityContact DMO Object
The OpportunityContactRole DLO is mapped to the [OpportunityContact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-opportunitycontactdmo-dmo.md).


![Mapping diagram for OpportunityContactRole DLO to OpportunityContact DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OpportunityContactRole_to_OpportunityContactDmo_def_v3.svg '{"class": "image-lg"}')
* The OpportunityContactRole DLO field **OpportunityId** maps to the OpportunityContact DMO Object **OpportunityId** field.
* The OpportunityContactRole DLO field **IsPrimary** maps to the OpportunityContact DMO Object **IsPrimary** field.
* The OpportunityContactRole DLO field **ContactId** maps to the OpportunityContact DMO Object **AccountContactId** field.
* The OpportunityContactRole DLO field **DataSourceObject** maps to the OpportunityContact DMO Object **DataSourceObjectId** field.
* The OpportunityContactRole DLO field **Role** maps to the OpportunityContact DMO Object **OpportunitytContactRole** field.
* The OpportunityContactRole DLO field **DataSource** maps to the OpportunityContact DMO Object **DataSourceId** field.
* The OpportunityContactRole DLO field **Id** maps to the OpportunityContact DMO Object **Id** field.
