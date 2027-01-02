---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb8351033a708682f75dfe7d6768603026cdc606f7ceea0c0055ba31fa5b44bc
title: Opportunity DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-opportunity_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-opportunity_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dbcf802a13446cae930bf62d0554cfd96864c1c8a460df5d939b9214c6a7d471
products:
  - Data 360
---
# Opportunity DLO Mappings

The Opportunity object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Opportunity](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Opportunity_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Opportunity DMO Object
The Opportunity DLO is mapped to the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-opportunitydmo-dmo.md).


![Mapping diagram for Opportunity DLO to Opportunity DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Opportunity_to_OpportunityDmo_def_v3.svg '{"class": "image-lg"}')
* The Opportunity DLO field **IsClosed** maps to the Opportunity DMO Object **IsClosed** field.
* The Opportunity DLO field **IsWon** maps to the Opportunity DMO Object **IsWon** field.
* The Opportunity DLO field **NextStep** maps to the Opportunity DMO Object **NextStep** field.
* The Opportunity DLO field **Amount** maps to the Opportunity DMO Object **TotalAmount** field.
* The Opportunity DLO field **Name** maps to the Opportunity DMO Object **NameInterfaceField** field.
* The Opportunity DLO field **DataSourceObject** maps to the Opportunity DMO Object **DataSourceObjectId** field.
* The Opportunity DLO field **DataSource** maps to the Opportunity DMO Object **DataSourceId** field.
* The Opportunity DLO field **CreatedDate** maps to the Opportunity DMO Object **CreatedDate** field.
* The Opportunity DLO field **StageName** maps to the Opportunity DMO Object **OpportunityStageId** field.
* The Opportunity DLO field **Name** maps to the Opportunity DMO Object **OpportunityName** field.
* The Opportunity DLO field **Id** maps to the Opportunity DMO Object **Id** field.
* The Opportunity DLO field **LeadSource** maps to the Opportunity DMO Object **LeadSourceId** field.
* The Opportunity DLO field **LastModifiedDate** maps to the Opportunity DMO Object **LastModifiedDate** field.
* The Opportunity DLO field **Description** maps to the Opportunity DMO Object **Description** field.
* The Opportunity DLO field **CloseDate** maps to the Opportunity DMO Object **CloseDate** field.
* The Opportunity DLO field **Fmla_CloseDt_Date** maps to the Opportunity DMO Object **CloseDt** field.
* The Opportunity DLO field **Type** maps to the Opportunity DMO Object **OpportunityTypeId** field.
* The Opportunity DLO field **ForecastCategory** maps to the Opportunity DMO Object **OpportunityForecastCategory** field.
* The Opportunity DLO field **OwnerId** maps to the Opportunity DMO Object **OwnerUserId** field.
* The Opportunity DLO field **AccountId** maps to the Opportunity DMO Object **CustomerAccountId** field.
* The Opportunity DLO field **CampaignId** maps to the Opportunity DMO Object **CampaignId** field.
* The Opportunity DLO field **ContractId** maps to the Opportunity DMO Object **ContractId** field.
* The Opportunity DLO field **ExpectedRevenue** maps to the Opportunity DMO Object **ExpectedRevenueAmount** field.
* The Opportunity DLO field **ForecastCategoryName** maps to the Opportunity DMO Object **OpportunityForecastCategoryId** field.
* The Opportunity DLO field **IsPrivate** maps to the Opportunity DMO Object **IsPrivate** field.
* The Opportunity DLO field **LastActivityDate** maps to the Opportunity DMO Object **LastActivityDate** field.
* The Opportunity DLO field **LastStageChangeDate** maps to the Opportunity DMO Object **LastStageChangeDate** field.
* The Opportunity DLO field **Probability** maps to the Opportunity DMO Object **Probability** field.
* The Opportunity DLO field **TotalOpportunityQuantity** maps to the Opportunity DMO Object **TotalProductQuantity** field.
* The Opportunity DLO field **Has_Opportunity_Line_Item** maps to the Opportunity DMO Object **HasOpportunityProduct** field.
* The Opportunity DLO field **AgeInDays** maps to the Opportunity DMO Object **AgeInDays** field.
* The Opportunity DLO field **Has_Open_Activity** maps to the Opportunity DMO Object **HasOpenActivity** field.
* The Opportunity DLO field **LastActivityInDays** maps to the Opportunity DMO Object **LastActivityInDays** field.
