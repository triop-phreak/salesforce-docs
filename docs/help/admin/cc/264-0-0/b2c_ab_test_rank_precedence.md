---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ad22a4d5b12a796b64c575571e27ebee788e58b6a87854b9b45bd0c9f4efb44
title: A/B Test Rank Precedence for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_ab_test_rank_precedence.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_rank_precedence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6e65b49d9bb8c16bc84bf56ea5eda23e8c77d38ccabeb75ec086708535260ef
description: When multiple promotions apply at the same time, B2C Commerce uses rank to decide which takes precedence. Promotions in an A/B test segment always outrank promotions outside the test. Within a test, promotions apply from lowest rank value to highest, and promotions with no rank (NONE) apply last.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# A/B Test Rank Precedence for B2C Commerce

When multiple promotions apply at the same time, B2C Commerce uses rank to decide which takes precedence. Promotions in an A/B test segment always outrank promotions outside the test. Within a test, promotions apply from lowest rank value to highest, and promotions with no rank (NONE) apply last.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Using B2C Commerce for A/B testing is supported only for SiteGenesis and SFRA storefronts.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Use this information when you enter a rank on the **Promotions** tab in [Configure A/B Test Segments for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_an_ab_test_segment.htm&release=264.0.0&type=5 "After you create an A/B test, add test segments, set each segment's allocation, and assign the promotions, slot configurations, and sorting rules that shoppers in each segment see.").

The rank for a promotion introduced for an A/B test group (even a rank of _NONE_) has precedence over the rank of a promotion outside the context of A/B testing. For example, a promotion of the lowest rank (NONE) that participation in an A/B test segment imposes outranks a promotion of the highest rank that you generally assign to a campaign. If two promotions for an A/B test have equal rank, the tie is broken via existing promotion precedence rules. For example, with equally ranked promotions, B2C Commerce breaks ties using their schedule and last modified dates.

For example, a merchant is testing two promotions, while there are also two promotions within a campaign, as follows:

  
| Promotion | Container | Rank |
| --- | --- | --- |
| 20% off on all Damon brand products | A/B test | NONE |
| 30% off on all fall blouses | A/B test | 60 |
| Buy one fall blouse, get one 50% off | Campaign | 10 |
| $10 off on all Damon brand products | Campaign | 20 |

A customer buys two Damon fall blouses. All the promotions in the previous table apply at the same time. Because A/B testing rank has precedence over a rank of the same type of experience outside the context of A/B testing, the customer receives either 30% or 20% off on both blouses, depending on which segment the customer enters.

A/B tests don’t change promotion exclusivity rules. A _global_ exclusive promotion that isn’t part of an A/B test still has precedence over a _class_ exclusive promotion that you add as an A/B test experience.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The rank of a slot configuration that you assign to an A/B test segment is irrelevant. Slot configurations that you assign to an A/B test take precedence over slot configurations that you assign to a campaign or to a site. A customer can only participate in one A/B test segment at a time. Because of these rules, there’s no case where the rank of the slot configuration that you assign to a segment compares to another rank.

#### See Also

- [Campaigns and Promotions in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_campaigns_and_promotions.htm&release=264.0.0&type=5 "In the Business Manager Online Marketing module, create campaigns and A/B tests that act as wrappers, containing experiences that include promotions, content slots, and sorting rules. Slot configurations and sorting rules, however, don't require assignment to campaigns or A/B tests to take effect. Slot configurations can be scheduled outside the context of an A/B test. A default sorting rule can be set for a category in a storefront catalog outside the context of a campaign or A/B test.")
- [Example: Compare Promotions with an A/B Test](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_comparing_promotions.htm&release=264.0.0&type=5 "Use an A/B test to find out which of three order-level promotions drives the most conversions. This example compares free shipping, a percentage discount, and a fixed-amount discount against a control group.")
- [A/B Test Sorting Rule Inheritance for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_sorting_rule_inheritance.htm&release=264.0.0&type=5 "Sorting rules that you assign to categories in an A/B test follow the same inheritance as sorting rules in a campaign. To get the result you want, assign rules only to the categories whose rule changes, and let the other categories inherit.")