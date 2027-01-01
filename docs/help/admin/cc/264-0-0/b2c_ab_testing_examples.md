---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 782be3300a6f1a7b4c54d82fa9ccf66c7a18cb5d430d4eccdefe3fedf7ec4b9e
title: A/B Test Examples for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_ab_testing_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 666d76edddc86b99fba32b7169c38ffc1748b1d3b835d116c4881a39f807f6ec
description: Review examples of A/B tests for promotions, content slots, search sorting, and product templates.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# A/B Test Examples for B2C Commerce

Review examples of A/B tests for promotions, content slots, search sorting, and product templates.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Using B2C Commerce for A/B testing is supported only for SiteGenesis and SFRA storefronts.

- **[Example: Compare Promotions with an A/B Test](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_comparing_promotions.htm&release=264.0.0&type=5)**  
    Use an A/B test to find out which of three order-level promotions drives the most conversions. This example compares free shipping, a percentage discount, and a fixed-amount discount against a control group.
- **[Example: Compare Content Slots with an A/B Test](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_comparing_content_slots.htm&release=264.0.0&type=5)**  
    Use an A/B test to find out which of two creative content sets in a content slot gets more registered shoppers to check out. This example compares the content sets against a control group, with checkout rate as the key metric.
- **[Example: Compare Search Sorting Rules with an A/B Test](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_comparing_search_sorting.htm&release=264.0.0&type=5)**  
    Use an A/B test to find out which of two sorting rules produces the highest revenue for a category. This example uses the Top Sellers and Best Margin active data to define two new sorting rules.
- **[Example: Compare Product Templates with an A/B Test](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_comparing_product_templates.htm&release=264.0.0&type=5)**  
    Use an A/B test to find out whether a more prominent placement of product reviews on product detail pages increases additions to baskets. This example requires a developer to create the alternate template.
- **[Example: Test Multiple Slot Combinations with an A/B Test](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_getting_complicated_testing.htm&release=264.0.0&type=5)**  
    Use one A/B test to measure two changes at once: the order of recommended products and the background image in a home page slot. This example uses four segments to test every combination when there isn't time to run separate tests.

#### See Also

- [Manage A/B Tests for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_management.htm&release=264.0.0&type=5 "Manage existing A/B tests by changing the configuration, or copying, deleting, pausing, stopping, or extending the test.")