---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68ed9a9d77fa333ee603903cdc345ab538764818b108aeafd039f9080c0030fe
title: A/B Test Sorting Rule Inheritance for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_ab_test_sorting_rule_inheritance.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_sorting_rule_inheritance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5bfe09b2641e6cd8c06688716524123553d75c014f0d15e2390f9023f748a29
description: Sorting rules that you assign to categories in an A/B test follow the same inheritance as sorting rules in a campaign. To get the result you want, assign rules only to the categories whose rule changes, and let the other categories inherit.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# A/B Test Sorting Rule Inheritance for B2C Commerce

Sorting rules that you assign to categories in an A/B test follow the same inheritance as sorting rules in a campaign. To get the result you want, assign rules only to the categories whose rule changes, and let the other categories inherit.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Using B2C Commerce for A/B testing is supported only for SiteGenesis and SFRA storefronts.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Use this information when you assign sorting rules on the **Sorting Rules** tab in [Configure A/B Test Segments for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_an_ab_test_segment.htm&release=264.0.0&type=5 "After you create an A/B test, add test segments, set each segment's allocation, and assign the promotions, slot configurations, and sorting rules that shoppers in each segment see.").

B2C Commerce handles sorting rule inheritance the same way for both A/B tests and Campaigns. For example, if you have categories A > B > C and only assign a [sorting rule](https://help.salesforce.com/s/articleView?id=cc.b2c_how_sorting_rules_work.htm&release=264.0.0&type=5 "B2C Commerce Sorting rules enable you to control the presentation of search results to the customer. Use sorting rules to bring products to the attention of customers by having them appear at the top of search results. Use any attribute to sort search results or a weighted blend of multiple attributes. To blend multiple attributes, create dynamic attributes.") to A, B and C inherit the sorting rule. If you assign a different sorting rule to B, A has its assigned rule and B and C have the rule you assigned to B. If you assign only a rule to A, and create an A/B test that overrides the sorting rule assigned to A, A, B, and C all use that rule. However, if you assign a rule to B, then even if you override the sorting rule at A, B doesn't inherit it.

However, you must configure your A/B tests to take advantage of sorting rule inheritance. In general, when configuring an A/B test with sorting rules, you must only select the top-level categories and rely on inheritance, and not select all subcategories in the category tree (explicitly assigning a sorting rule to each category). With A/B tests, not only can you change the inherited sorting rule, you can also change the sorting rule that was assigned in the catalog.

For example, assume the following sorting rule inheritance for a catalog:

Catalog (rule 1 assigned)

- category A (rule 1 inherited from catalog)
- category B (rule 2 assigned, overrides rule 1 from category A)
    - category B1 (rule 1 assigned, overrides rule 2 from category B)
- category C (rule 1 inherited from catalog)
- category D (rule 3 assigned, overrides rule 1 from category C)

We want to A/B test the effect of assigning rule 1 to categories B and D. Half of the customers get the _normal_ sorting rules; while the other half gets rule 1 for categories B and D. You want the second half of customers to get sorting rules as if you assigned them this way:

Catalog (rule 2 assigned)

- category A (rule 2 inherited from catalog)
- category B (rule 1 assigned, overrides rule 2 from category A)
    - category B1 (rule 1 inherited from category B)
- category C (rule 2 inherited from catalog)
- category D (rule 1 assigned, overrides rule 2 from category C)

An A/B test doesn't completely replace the normal configuration for a site, it only adds to it. This means you can't assign rule 1 to the catalog in the A/B test and have all the categories inherit it. Assign sorting rules to categories in the A/B test that change the _normal_ configuration to the one you want for the test. The difference between the two configurations is as follows:

- Instead of assigning rule 2 to category B, assign rule 1 to category B.
- Instead of assigning rule 3 to category D, assign rule 1 to category D.

In Business Manager, this equates to a single sorting rule experience for rule 1 that you assign to categories B and D. Because A/B test experiences take precedence over _normal_ site behavior, when a customer is in the test, the customer gets rule 1 for categories B and D, and their descendants.

In another example, assume a different A/B test of the effect of assigning rule 2 to all categories. In this case, the only _normal_ sorting rule assignment that is correct is for category B. You must change the assigned rules for categories A, B1, C, D, and the catalog. In Business Manager, this equates again to a single sorting rule experience for rule 2 that you assign to categories A, B1, C, and D, and the catalog.

#### See Also

- [A/B Test Rank Precedence for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_rank_precedence.htm&release=264.0.0&type=5 "When multiple promotions apply at the same time, B2C Commerce uses rank to decide which takes precedence. Promotions in an A/B test segment always outrank promotions outside the test. Within a test, promotions apply from lowest rank value to highest, and promotions with no rank (NONE) apply last.")
- [Example: Compare Search Sorting Rules with an A/B Test](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_comparing_search_sorting.htm&release=264.0.0&type=5 "Use an A/B test to find out which of two sorting rules produces the highest revenue for a category. This example uses the Top Sellers and Best Margin active data to define two new sorting rules.")
- [Sorting Rules for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_sorting_rules.htm&release=264.0.0&type=5 "Use B2C Commerce sorting rules to control the order in which search results appear to help your customers quickly find the products they’re interested in.")