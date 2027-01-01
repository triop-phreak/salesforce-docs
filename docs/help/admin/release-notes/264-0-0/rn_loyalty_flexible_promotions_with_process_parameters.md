---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50f7af219b864280fd559aecacd4f6e9485a55d9b6de242b93c3dae9ceaa8717
title: Build More Flexible Loyalty Promotions with Process Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_loyalty_flexible_promotions_with_process_parameters.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_flexible_promotions_with_process_parameters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2167581a3934080a4a4a8fe1b1e460c79225d57f5abfe138c858e88e0436437
description: Program managers can mark loyalty program process parameters as available for promotion configuration. Marketing managers can then use those parameters in the Accrual Events template in the Quick Promotion wizard when defining additional eligibility rules and point-based rewards. For point-based rewards, only Number-type parameters are available as the reward value. For additional eligibility rules, parameters of all data types are available.
products:
  - Cross Cloud
release: "264"
---
# Build More Flexible Loyalty Promotions with Process Parameters

Program managers can mark loyalty program process parameters as available for promotion configuration. Marketing managers can then use those parameters in the Accrual Events template in the Quick Promotion wizard when defining additional eligibility rules and point-based rewards. For point-based rewards, only Number-type parameters are available as the reward value. For additional eligibility rules, parameters of all data types are available.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Loyalty Management.

**Why:** Here are a few ways to build more flexible promotions with process parameters:

- Use parameters as a single control point across multiple promotions to adjust conditions and calculations without modifying or deactivating any promotion. For example, to incentivize off-season purchases, lower the minimum spend threshold parameter value.
- Use formula-type parameters, including formulas that use transaction journal fields, to calculate reward values dynamically. For example, store the base points credited by a program process rule in a loyalty program process parameter. Then use that parameter in quick promotions to define rewards, such as points multipliers.

**How:** In the Use Parameter As section of the loyalty program process parameter record, select **Resource in Quick Promotion configuration**. Then, in the Configure Promotion Template step of the Quick Promotion wizard, use the parameter.

#### See Also

- [_Salesforce Help:_ Create a Loyalty Program Process Parameter](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_parameter.htm&language=en_US)