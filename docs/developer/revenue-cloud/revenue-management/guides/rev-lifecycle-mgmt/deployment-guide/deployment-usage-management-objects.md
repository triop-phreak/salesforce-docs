---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb86c20674083e4fb6665f819d958ea34c819f5dad727e88b2408162192e6481
title: Usage Management Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/deployment-guide/deployment-usage-management-objects.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-usage-management-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db060241b3c26d78c4614e7680e24bc6698c04814452ef03d76cbe583265e0fd
products:
  - Revenue Cloud
---

# Usage Management Objects

This table provides the deployment sequence, object types, API names, and lookup fields for Usage Management objects in Revenue Management.

|Object Use Type|Object Name|Object API|Deployment Sequence|Lookup Fields (Foreign Keys)|
|---------------|-----------|----------|-------------------|----------------------------|
|Configuration|Usage Aggregation Policy|UsageResourceBillingPolicy|1|None|
|Configuration|Usage Grant Rollover Policy|UsageGrantRolloverPolicy|2|None|
|Configuration|Usage Grant Renewal Policy|UsageGrantRenewalPolicy|3|None|
|Configuration|Usage Overage Policy|UsageOveragePolicy|4|None|
|Configuration|Usage Commitment Policy|UsageCommitmentPolicy|5|None|
|Configuration|Rate Card|RateCard|6|None|
|Configuration|Usage Resource|UsageResource|7|UnitOfMeasure, UnitOfMeasureClass, Product2, UsageResourceBillingPolicy|
|Configuration|Price Book Rate Card|PriceBookRateCard|8|PriceBook2, RateCard|
|Configuration|Rating Frequency Policy|RatingFrequencyPolicy|9|Product2, UsageResource|
|Configuration|Product Usage Resource|ProductUsageResource|10|Product2, UsageResource|
|Configuration|Rate Card Entry|RateCardEntry|11|RateCard, UnitOfMeasure, UnitOfMeasureClass, UsageResource, Product2, ProductSellingModel|
|Configuration|Usage Resource Policy|UsageResourcePolicy|12|UsageResource, UsageOveragePolicy, RatingFrequencyPolicy, UsageResourceBillingPolicy, UsageCommitmentPolicy|
|Configuration|Product Usage Grant|ProductUsageGrant|13|ProductUsageResource, UnitOfMeasure, UnitOfMeasureClass, UsageGrantRolloverPolicy, UsageGrantRenewalPolicy, Product2, ProductSellingModel|
|Configuration|Product Usage Resource Policy|ProductUsageResourcePolicy|14|ProductUsageResource, UsageOveragePolicy, RatingFrequencyPolicy, UsageResourceBillingPolicy, UsageCommitmentPolicy, ProductSellingModel|
|Configuration|Rate Adjustment By Tier|RateAdjustmentByTier|15|RateCardEntry|
|Configuration|Rate Adjustment By Attribute|RateAdjustmentByAttribute|16|RateCardEntry, AttributeBasedAdjRule|

**See Also**  


-   [*Revenue Cloud Developer Guide*: Usage Management Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/usage_management_std_objects_parent.htm)
-   [Explore the Revenue Cloud Data Model](https://help.salesforce.com/s/articleView?id=ind.data_model_overview.htm)

