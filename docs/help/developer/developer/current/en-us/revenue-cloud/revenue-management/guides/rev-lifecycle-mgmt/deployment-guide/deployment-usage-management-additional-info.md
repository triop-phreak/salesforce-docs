---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d1ad077879582e381250cd0ef2c77f49ff14e9eafac6a6b23045e2108d9cd69
title: Usage Management Additional Information
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/deployment-guide/deployment-usage-management-additional-info.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-usage-management-additional-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3873a7248ec27a29b8c8c11806caee0e087d0b60a6b4a03b50e2f75ebeafe9a4
products:
  - Revenue Cloud
---

# Usage Management Additional Information

Get to know additional deployment information for Usage Management in Revenue Management, including active or inactive states, object information, and migration considerations.

## Object-Specific Information

|Object Name|Object API|Notes|
|-----------|----------|-----|
|Rate Card|RateCard|[Considerations for Migrating Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_decision_table_migration_considerations.htm&type=5); [Considerations for Migrating Expression Sets](https://help.salesforce.com/s/articleView?id=ind.considerations_for_migrating_expression_sets.htm&type=5); or [Migrate Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions_packages.htm&type=5).|
|Price Book Rate Card|PriceBookRateCard|[Considerations for Migrating Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_decision_table_migration_considerations.htm&type=5); [Considerations for Migrating Expression Sets](https://help.salesforce.com/s/articleView?id=ind.considerations_for_migrating_expression_sets.htm&type=5); or [Migrate Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions_packages.htm&type=5).|
|Product Usage Resource|ProductUsageResource|Effective end date can be extended in Active state.|
|Rate Card Entry|RateCardEntry|[Considerations for Migrating Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_decision_table_migration_considerations.htm&type=5); [Considerations for Migrating Expression Sets](https://help.salesforce.com/s/articleView?id=ind.considerations_for_migrating_expression_sets.htm&type=5); [Migrate Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions_packages.htm&type=5); or No updates are allowed in Active or Inactive state.|
|Product Usage Grant|ProductUsageGrant|The Effective End Date can be extended in Active state.|
|Rate Adjustment By Tier|RateAdjustmentByTier|[Considerations for Migrating Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_decision_table_migration_considerations.htm&type=5); [Considerations for Migrating Expression Sets](https://help.salesforce.com/s/articleView?id=ind.considerations_for_migrating_expression_sets.htm&type=5); or [Migrate Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions_packages.htm&type=5).|
|Rate Adjustment By Attribute|RateAdjustmentByAttribute|[Considerations for Migrating Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_decision_table_migration_considerations.htm&type=5); [Considerations for Migrating Expression Sets](https://help.salesforce.com/s/articleView?id=ind.considerations_for_migrating_expression_sets.htm&type=5); or [Migrate Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions_packages.htm&type=5).|
|Usage Commitment Asset Related Object|UsageCmtAssetRelatedObj|The RelatedObjectId lookup field is polymorphic.|

## Other Information

-   For Selling (Revenue Cloud Advanced), perform these actions:

    -   Confirm that Rates, Grants, and Policies for usage products are set up correctly.
    -   Extend and sync the SalesTransaction context definition.
    -   Confirm that the pricing procedure is active and set up correctly in Revenue Settings.
    -   Refresh Decision Tables (DT) being referred in pricing procedures.
    -   Set up and activate the rating discovery procedure.
    -   Sync the RatingDiscovery context definition.
    -   Refresh all Decision Tables (DTs) being used in the rating discovery procedure.
-   For Consumption (Revenue Cloud Billing), perform these actions:

    -   Clone and set up the Orchestration Flow.
    -   Configure the Data Processing Engine (DPE) jobs.
    -   Set up and activate the rating procedure.
    -   Sync the Rate Management context definition.
    -   Refresh all Decision Tables (DTs) being used in the rating procedure.

-   These components have dependencies on Industries common Features:

    -   Rating or Discovery Procedures: Expression Set
    -   Rating, Discovery, or Selling Journey: Business Rules Engine and Context Service
    -   Rating or summary creation: Batch and Data Processing Engine
-   After migration, selling and consumption-related object records such as UnitOfMeasureClass, UsageResource, RateCardEntry, ProductUsageResource, ProductUsageGrant must be active before you use it.

For ProductUsageResource and ProductUsageGrant objects, review these considerations.

-   You can delete records in Draft or Inactive states. You can’t delete a record in Active state.
-   After you activate a record, you can extend end date only.
-   The applicable status transitions are Draft, Active, and Inactive.

You can edit a RateCardEntry object in Draft status only. You can’t edit this object after you've activated it. The applicable status transitions are:

-   Draft, Active, and Inactive
-   Inactive and Active

