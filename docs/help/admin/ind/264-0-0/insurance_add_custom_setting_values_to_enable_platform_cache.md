---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41fe5e92763a59974ba6090c897ee7bb1a44413a1070200d9dd080609fd86496
title: Add Custom Setting Values to Enable Platform Cache
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_custom_setting_values_to_enable_platform_cache.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_custom_setting_values_to_enable_platform_cache.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85902aa67af3403fe705c0f159a37a1aef8a517bff88fe2dd3421e6f951de955
description: To enable caching, you must first enable the platform cache in your org. Allocate a minimum of 5 MB of cache space to Organization Level Cache.
products:
  - Insurance
release: "264"
---
# Add Custom Setting Values to Enable Platform Cache

To enable caching, you must first enable the platform cache in your org. Allocate a minimum of 5 MB of cache space to Organization Level Cache.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Don't enable the platform cache in any of your development environments. It is intended to speed performance in production and performance test environments. It can cause problems when you're actively developing in Vlocity.

1. Enable the Platform Cache for Product Attributes
    1. From **Setup**, in the **Quick Find** box, enter Custom Settings, and then select **Custom Settings**.
    2. Click **Manage** next to **CPQ Configuration Setup**, and then click **New**.
    3. For **Name**, enter CacheEnabled.
    4. For **Setup Value**, enter true.
    5. Save the custom setting.
2. Enable the Platform Cache for Product Ratings
    1. From **Setup**, in the **Quick Find** box, enter Custom Settings, and then select **Custom Settings**.
    2. Click **Manage** next to **General Settings**, and then click **New**.
    3. For **Name**, enter CalculationProcedureCachePartition.
    4. For **Value**, enter RatingCache.
    5. Save the custom setting.
3. Enable Platform Cache for State Model
    1. From **Setup**, in the **Quick Find** box, enter Custom Settings, and then select **Custom Settings**.
    2. Click **Manage** next to **General Settings**, and then click **New**.
    3. For **Name**, enter StateModelRulesCachePartition.
    4. For **Value**, enter VlocityMetadata.
    5. Save the custom setting.

Head back to the manual post-upgrade steps and complete the next task in the list.

- **[Caching Mechanisms for BRE and Rating Components](https://help.salesforce.com/s/articleView?id=ind.insurance_rating_cache_and_bre_cache_behavior.htm&release=264.0.0&type=5)**  
    Expression Sets and Decision Matrices use Salesforce Scale cache automatically and don’t rely on the Platform cache (Rating Cache). Only Calculation Procedures and Calculation Matrices use Platform cache to store rating data.