---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d5fd4174e3caf356d9e15098b968bda74aa2c656c5bdf8dc1cb89ace63e0ce6
title: CampaignMember DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-campaignmember_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-campaignmember_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7842caf847600b5d554668acc02963a3ca730d177655568aee61d4ebc0d76150
products:
  - Data 360
---
# CampaignMember DLO Mappings

The CampaignMember object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for CampaignMember](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CampaignMember_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the CampaignMember DMO Object
The CampaignMember DLO is mapped to the [CampaignMember DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-campaignmemberdmo-dmo.md).


![Mapping diagram for CampaignMember DLO to CampaignMember DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CampaignMember_to_CampaignMemberDmo_def_v3.svg '{"class": "image-lg"}')
* The CampaignMember DLO field **LeadOrContactId** maps to the CampaignMember DMO Object **IndividualSourceId** field.
* The CampaignMember DLO field **Id** maps to the CampaignMember DMO Object **Id** field.
* The CampaignMember DLO field **CampaignId** maps to the CampaignMember DMO Object **CampaignId** field.
* The CampaignMember DLO field **DataSourceObject** maps to the CampaignMember DMO Object **DataSourceObjectId** field.
* The CampaignMember DLO field **Type** maps to the CampaignMember DMO Object **IndividualSourceObject** field.
* The CampaignMember DLO field **Status** maps to the CampaignMember DMO Object **CampaignMemberStatus** field.
* The CampaignMember DLO field **DataSource** maps to the CampaignMember DMO Object **DataSourceId** field.
* The CampaignMember DLO field **FirstRespondedDate** maps to the CampaignMember DMO Object **FirstResponseDateTime** field.
* The CampaignMember DLO field **LeadOrContactId** maps to the CampaignMember DMO Object **IndividualId** field.
* The CampaignMember DLO field **HasRespondedBoolean** maps to the CampaignMember DMO Object **HasResponded** field.
* The CampaignMember DLO field **FirstRespondedDateOnly** maps to the CampaignMember DMO Object **FirstRespondedDate** field.
