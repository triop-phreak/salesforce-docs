---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1cb9ed1c7cdb72bde6b51d629dd584ab92cffc728e6b8f142b479c7b449e1813
title: Campaign DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-campaign_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-campaign_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a719428fef96ce8aa06e4ab3efa3d40a9afa1ba41547b29d73318972eb95e267
products:
  - Data 360
---
# Campaign DLO Mappings

The Campaign object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Campaign](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Campaign_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Campaign DMO Object
The Campaign DLO is mapped to the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-campaigndmo-dmo.md).


![Mapping diagram for Campaign DLO to Campaign DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Campaign_to_CampaignDmo_def_v3.svg '{"class": "image-lg"}')
* The Campaign DLO field **DataSourceObject** maps to the Campaign DMO Object **DataSourceObjectId** field.
* The Campaign DLO field **Id** maps to the Campaign DMO Object **Id** field.
* The Campaign DLO field **ParentId** maps to the Campaign DMO Object **ParentCampaignId** field.
* The Campaign DLO field **Name** maps to the Campaign DMO Object **NameInterfaceField** field.
* The Campaign DLO field **DataSource** maps to the Campaign DMO Object **DataSourceId** field.
* The Campaign DLO field **Description** maps to the Campaign DMO Object **Description** field.
* The Campaign DLO field **ActualCost** maps to the Campaign DMO Object **ActualCostAmount** field.
* The Campaign DLO field **BudgetedCost** maps to the Campaign DMO Object **BudgetedCostAmount** field.
* The Campaign DLO field **EndDate** maps to the Campaign DMO Object **CampaignEndDate** field.
* The Campaign DLO field **ExpectedResponse** maps to the Campaign DMO Object **ExpectedResponsePercent** field.
* The Campaign DLO field **ExpectedRevenue** maps to the Campaign DMO Object **ExpectedRevenueAmount** field.
* The Campaign DLO field **StartDate** maps to the Campaign DMO Object **CampaignStartDate** field.
* The Campaign DLO field **Status** maps to the Campaign DMO Object **CampaignStatus** field.
* The Campaign DLO field **Type** maps to the Campaign DMO Object **CampaignType** field.
