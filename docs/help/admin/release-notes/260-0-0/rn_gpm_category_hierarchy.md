---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 464234f70c11dad0946ffb6428dc8d132e2fa8013a381c12d2cff85b9dbe90e5
title: Scan All Categories for Eligible Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_gpm_category_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_gpm_category_hierarchy.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cc27a5d4c222f30f899d0dbd44fb87003c68149499fed834e7de28dd9384d07
description: Increase efficiency by selecting only the parent category that’s eligible for a promotion. Marketing managers can now skip selecting large sets of eligible child categories. The Eligible Promotions API and the Promotion Evaluation and Execution API now check promotion eligibility of products across five levels of its related category hierarchies.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Scan All Categories for Eligible Promotions

Increase efficiency by selecting only the parent category that’s eligible for a promotion. Marketing managers can now skip selecting large sets of eligible child categories. The Eligible Promotions API and the Promotion Evaluation and Execution API now check promotion eligibility of products across five levels of its related category hierarchies.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Global Promotions Management.

**How:** To add the CartLineProductCategoryHierarchy\_\_std node, go to Context Definitions in Setup and sync the CartDetailGetEligiblePromotion definition. Then, map the node’s tags in the Global Promotions Management rule library. Deactivate and reactivate your running promotions.

#### See Also

- [_Salesforce Help_: Create Custom Context Definitions](https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_setup_context_service_custom.htm&language=en_US)
- [_Salesforce Help_: Configure Rule Libraries for Promotion Context Definitions](https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_setup_context_service_rule_library.htm&language=en_US)
- [_Loyalty Management Developer Guide_: Eligible Promotions List (POST)](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_eligible_promotions.htm)
- [_Loyalty Management Developer Guide_: Promotion Execution (POST)](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_promotion_execution.htm)