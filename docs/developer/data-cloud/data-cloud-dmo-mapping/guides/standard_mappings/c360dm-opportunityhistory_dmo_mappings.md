---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac5736a39c4a905345be35ea917815d06d6c3a68cbb3f39756797f6a561d0958
title: OpportunityHistory DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-opportunityhistory_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-opportunityhistory_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54a6cf8e985427cd3f975e4c7095a451bbdcbab14d8073ccbfb436e7947fe4a2
products:
  - Data 360
---
# OpportunityHistory DLO Mappings

The OpportunityHistory object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for OpportunityHistory](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OpportunityHistory_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the OpportunityHistory DMO Object
The OpportunityHistory DLO is mapped to the [OpportunityHistory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-opportunityhistorydmo-dmo.md).


![Mapping diagram for OpportunityHistory DLO to OpportunityHistory DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OpportunityHistory_to_OpportunityHistoryDmo_def_v3.svg '{"class": "image-lg"}')
* The OpportunityHistory DLO field **Id** maps to the OpportunityHistory DMO Object **Id** field.
* The OpportunityHistory DLO field **CreatedDate** maps to the OpportunityHistory DMO Object **CreatedDate** field.
* The OpportunityHistory DLO field **Amount** maps to the OpportunityHistory DMO Object **TotalSaleAmount** field.
* The OpportunityHistory DLO field **PrevAmount** maps to the OpportunityHistory DMO Object **PreviousTotalSaleAmount** field.
* The OpportunityHistory DLO field **CloseDate** maps to the OpportunityHistory DMO Object **CloseDate** field.
* The OpportunityHistory DLO field **PrevCloseDate** maps to the OpportunityHistory DMO Object **PreviousCloseDate** field.
* The OpportunityHistory DLO field **ExpectedRevenue** maps to the OpportunityHistory DMO Object **ExpectedRevenueAmount** field.
* The OpportunityHistory DLO field **StageName** maps to the OpportunityHistory DMO Object **OpportunityStageId** field.
* The OpportunityHistory DLO field **ForecastCategory** maps to the OpportunityHistory DMO Object **ForecastCategory** field.
* The OpportunityHistory DLO field **Probability** maps to the OpportunityHistory DMO Object **ProbabilityPercent** field.
* The OpportunityHistory DLO field **OpportunityId** maps to the OpportunityHistory DMO Object **OpportunityId** field.
* The OpportunityHistory DLO field **CreatedById** maps to the OpportunityHistory DMO Object **CreatedById** field.
* The OpportunityHistory DLO field **SystemModstamp** maps to the OpportunityHistory DMO Object **SystemModstamp** field.
* The OpportunityHistory DLO field **DataSource** maps to the OpportunityHistory DMO Object **DataSourceId** field.
* The OpportunityHistory DLO field **DataSourceObject** maps to the OpportunityHistory DMO Object **DataSourceObjectId** field.
