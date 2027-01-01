---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1f048211dbb0ec32f4637770938f2b26de271dd7811b7084a97009bc2058f91
title: Mobile App configuration for Medical Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_insights_mobile_app_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_insights_mobile_app_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1415976d73d57b5eae514cb62c6a808ac25bc3f6ae74a64fb69eb894393f7663
description: Create object metadata cache configuration for supported Medical Insights objects and generate a metadata cache to make sure your sales reps can capture insights on the Life Sciences Cloud Mobile app.
products:
  - Life Sciences
release: "264"
---
# Mobile App configuration for Medical Insights

Create object metadata cache configuration for supported Medical Insights objects and generate a metadata cache to make sure your sales reps can capture insights on the Life Sciences Cloud Mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise and Unlimited Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement, Agentforce for LifeSciences Cloud, Einstein GPT Prompt Builder, and Einstein GPT Platform Add-on licenses, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

When configuring the DBSchema records, ensure they are assigned to the profiles that will be using Insights, such as the organization's field and admin profiles.

Here's the list of objects used for managing Medical Insights.

  
| Object | Type | where Clause |
| --- | --- | --- |
| DbSchema\_GoalDefinition | Data | NA |
| DbSchema\_GoalAssignment | Data | NA |
| DbSchema\_UserReaction | Data | NA |
| DbSchema\_MedicalInsight | Data | NA |
| DbSchema\_MedicalInsightAccount | Data | AccountId IN (SELECT AccountId FROM ProviderAcctTerritoryInfo WHERE IsAvailableOffline = true AND Territory2Id = '{USER.TERRITORYID}') |
| DbSchema\_MedicalInsightProduct | Data | ProductId IN ( Select ProductId from ProductTerrDtlAvailability Where TerritoryId = {USER.TERRITORYID} AND IsActive = true ) AND ProductId NOT IN ( Select ProductId from ProductTerritoryAvailability Where TerritoryId = {USER.TERRITORYID} AND AlignmentType = 'Territory Exclusion' AND UsageType = 'LifeSciences' AND Status = 'Active' ) |
| DbSchema\_Subject | Data | NA |
| DbSchema\_SubjectAssignment | Data | AssignmentId IN (SELECT Id FROM MedicalInsight ) |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note After you create these configurations, [generate a metadata cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&language=en_US). The metadata cache downloads the required objects so users can access their audio briefings even in areas with limited network coverage, and ensures the mobile app accesses the latest metadata definitions, including any schema changes for supported objects.

#### See Also

- [_Salesforce Help:_ Set Up Life Sciences Cloud Mobile App](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_mobile_app_setup.htm&language=en_US)
- [_Salesforce Help:_ Create Object Metadata Cache Configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&language=en_US)
- [_Salesforce Help:_ Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&language=en_US)