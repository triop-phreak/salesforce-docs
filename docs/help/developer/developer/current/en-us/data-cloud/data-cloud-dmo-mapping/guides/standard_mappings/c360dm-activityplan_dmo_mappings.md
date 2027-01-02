---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f5930090fa0303ed79dca2972ce1ffb85237fa0ee7248ac2f5f8e6bdab46d8f
title: ActivityPlan DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-activityplan_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-activityplan_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a0cd83be39b6f5f87d26f66278f77faf68990eb48a8dcea8b7ffde222d08015
products:
  - Data 360
---
# ActivityPlan DLO Mappings

The ActivityPlan object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ActivityPlan](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ActivityPlan_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ActivityPlan DMO Object
The ActivityPlan DLO is mapped to the [ActivityPlan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-activityplandmo-dmo.md).


![Mapping diagram for ActivityPlan DLO to ActivityPlan DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ActivityPlan_to_ActivityPlanDmo_def_v3.svg '{"class": "image-lg"}')
* The ActivityPlan DLO field **Active** maps to the ActivityPlan DMO Object **IsActive** field.
* The ActivityPlan DLO field **ActivityChgRvwThresholdPct** maps to the ActivityPlan DMO Object **ActivityChgRvwThresholdPct** field.
* The ActivityPlan DLO field **Assignee_Due_Date** maps to the ActivityPlan DMO Object **AssigneeDueDate** field.
* The ActivityPlan DLO field **Assignee_Plan_Adjustment_End_Date** maps to the ActivityPlan DMO Object **AssigneePlanAdjEndDate** field.
* The ActivityPlan DLO field **Assignee_Plan_Adjustment_Start_Date** maps to the ActivityPlan DMO Object **AssigneePlanAdjStartDate** field.
* The ActivityPlan DLO field **Calculation_Enabled** maps to the ActivityPlan DMO Object **IsCalculationEnabled** field.
* The ActivityPlan DLO field **Comment** maps to the ActivityPlan DMO Object **CommentText** field.
* The ActivityPlan DLO field **DataSource** maps to the ActivityPlan DMO Object **DataSourceId** field.
* The ActivityPlan DLO field **DataSourceObject** maps to the ActivityPlan DMO Object **DataSourceObjectId** field.
* The ActivityPlan DLO field **Id** maps to the ActivityPlan DMO Object **Id** field.
* The ActivityPlan DLO field **Name** maps to the ActivityPlan DMO Object **NameInterfaceField** field.
* The ActivityPlan DLO field **ParentRecordId** maps to the ActivityPlan DMO Object **ParentRecordId** field.
* The ActivityPlan DLO field **Reviewer_Due_Date** maps to the ActivityPlan DMO Object **ReviewerDueDate** field.
* The ActivityPlan DLO field **Reviewer_Plan_Adjustment_End_Date** maps to the ActivityPlan DMO Object **ReviewerPlanAdjEndDate** field.
* The ActivityPlan DLO field **Reviewer_Plan_Adjustment_Start_Date** maps to the ActivityPlan DMO Object **ReviewerPlanAdjStartDate** field.
* The ActivityPlan DLO field **SourceSystemName** maps to the ActivityPlan DMO Object **DataSourceName** field.
* The ActivityPlan DLO field **Status** maps to the ActivityPlan DMO Object **Status** field.
* The ActivityPlan DLO field **TimePeriodId** maps to the ActivityPlan DMO Object **TimePeriodId** field.
* The ActivityPlan DLO field **TotalAcctAdjThresholdPct** maps to the ActivityPlan DMO Object **TotalAcctAdjThresholdPct** field.
* The ActivityPlan DLO field **TotalAcctChgThresholdPct** maps to the ActivityPlan DMO Object **TotalAcctChgThresholdPct** field.
* The ActivityPlan DLO field **TotalActvtyChgThresholdPct** maps to the ActivityPlan DMO Object **TotalActvtyChgThresholdPct** field.
* The ActivityPlan DLO field **TotalAllowAdjRequestCount** maps to the ActivityPlan DMO Object **TotalAllowAdjRequestCount** field.
* The ActivityPlan DLO field **Type** maps to the ActivityPlan DMO Object **Type** field.
* The ActivityPlan DLO field **UsageType** maps to the ActivityPlan DMO Object **UsageType** field.
* The ActivityPlan DLO field **WorkingDayCount** maps to the ActivityPlan DMO Object **WorkingDayCount** field.
