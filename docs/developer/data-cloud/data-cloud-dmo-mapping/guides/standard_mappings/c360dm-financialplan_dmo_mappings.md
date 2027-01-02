---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4263acbd9a549f0f7c1fc00f1b71956557df61414f376ddca900ea135e9f2aa9
title: FinancialPlan DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-financialplan_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-financialplan_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52ee895ac07cb8b49cc987edccb28929be76a583a5d6ad358872e6728096a37d
products:
  - Data 360
---
# FinancialPlan DLO Mappings

The FinancialPlan object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for FinancialPlan](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FinancialPlan_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the FinancialPlan DMO Object
The FinancialPlan DLO is mapped to the [FinancialPlan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-financialplandmo-dmo.md).


![Mapping diagram for FinancialPlan DLO to FinancialPlan DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FinancialPlan_to_FinancialPlanDmo_def_v3.svg '{"class": "image-lg"}')
* The FinancialPlan DLO field **AccountId** maps to the FinancialPlan DMO Object **PartyId** field.
* The FinancialPlan DLO field **DataSource** maps to the FinancialPlan DMO Object **DataSourceId** field.
* The FinancialPlan DLO field **DataSourceObject** maps to the FinancialPlan DMO Object **DataSourceObjectId** field.
* The FinancialPlan DLO field **Description** maps to the FinancialPlan DMO Object **Description** field.
* The FinancialPlan DLO field **EstimatedSuccessPercent** maps to the FinancialPlan DMO Object **EstimatedSuccessPercent** field.
* The FinancialPlan DLO field **Id** maps to the FinancialPlan DMO Object **Id** field.
* The FinancialPlan DLO field **Name** maps to the FinancialPlan DMO Object **NameInterfaceField** field.
* The FinancialPlan DLO field **Status** maps to the FinancialPlan DMO Object **FinancialPlanStatus** field.
* The FinancialPlan DLO field **Type** maps to the FinancialPlan DMO Object **FinancialPlanType** field.
