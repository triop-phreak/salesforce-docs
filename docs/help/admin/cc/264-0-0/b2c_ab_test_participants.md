---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c313660d771bb28466d0ee237e3ca8bd56a24ebf24f3442b89d5a39fbf53683
title: A/B Test Participants for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_ab_test_participants.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_participants.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cbcb67495ba8ef3623163499f5cc139747d95493aa866e406b5f8295772ef92
description: Customer groups and the participation expiration determine which shoppers are in an A/B test and how long each shopper stays in the same test segment. Only shoppers who allow tracking are eligible.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# A/B Test Participants for B2C Commerce

Customer groups and the participation expiration determine which shoppers are in an A/B test and how long each shopper stays in the same test segment. Only shoppers who allow tracking are eligible.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Using B2C Commerce for A/B testing is supported only for SiteGenesis and SFRA storefronts.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Use this information when you set **Participation Expiration** and **Qualifiers** in [Create an A/B Test for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_an_ab_test.htm&release=264.0.0&type=5 "Create an A/B test to compare storefront experiences across groups of shoppers. Set the participation trigger, expiration, key metrics, schedule, and qualifying customer groups, and then configure test segments.").

## Eligibility

Only shoppers for whom tracking is allowed are eligible for A/B tests in B2C Commerce. The Tracking site preference is session-specific. If your site doesn’t have the Tracking site preference enabled, your site's default Privacy setting determines A/B test eligibility. For how the tracking value is set, see [Set Privacy Preferences for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_setting_privacy_preferences.htm&release=264.0.0&type=5 "When shoppers visit a Salesforce B2C Commerce storefront, connected systems can collect and process their behavior and personal data to enhance the shopper experience. However, some shoppers can decide that they don’t want the merchant to collect their personal information.").

Define A/B test participants with these settings:

- One or more customer groups
- An expiration policy that defines when participation is valid.

To test only the shoppers you want to test, use customer groups to focus on specific types of customers.

## Participation Expiration

Select one of these options for **Participation Expiration**:

  
| Expiration | Duration | When to Use |
| --- | --- | --- |
| Per Session | Active for the duration of a session. | Provides a different experience each time the customer visits the site. |
| Per Customer | Active only when a customer is logged in. Active across all devices for a single customer. Lasts for the duration of the test. | Use when dealing only with logged-in customers who should have the same experience on every device they use. |
| Per Browser | Active for all sessions on a browser. Lasts for the duration of the test. | Provides the same experience on a browser for the duration of the test, regardless of whether the customer is logged in. |

B2C Commerce remembers each participant's assigned test segment for the length of the participation expiration you choose. For registered shoppers, B2C Commerce stores the assignment with the customer ID in the database, so the experience is consistent on every device. For unregistered shoppers, B2C Commerce writes the assignment to a cookie on the shopper's browser, so the experience is consistent only on the same device and browser.

## Sample Size and Concurrent Tests

Plan for a smaller sample size. Because only shoppers who allow tracking are eligible, and unregistered shoppers can see a different experience on each device or browser, consider longer test durations or different test criteria to capture statistically significant A/B test data.

Running tests one after the other has no effect on the participant pool. Tests that run at the same time share the possible participants, because B2C Commerce lets each customer participate in only one test at a time. The more tests run on the site, the fewer participants in each test. Fewer participants mean a smaller sample size, which often requires tests to run longer. All concurrent tests can have up to 12 test segments, not counting one shared control group, so the number of simultaneous tests is limited.

Tests that run at the same time can also influence each other. If their experiences overlap, the results can skew, because shoppers don't participate in other tests. If their experiences don't overlap but you measure the same metric, such as conversion rate, it's difficult to show that either experience caused an increase. To eliminate other influences, we recommend that you run one test at a time.

## Multiple Participation

B2C Commerce lets a customer participate in only one A/B test at a time. However, a single customer can participate in multiple segments of a single A/B test when participation expiration is set to Per Customer. Enable or disable multiple participation in a single A/B test segment with the **Allow Multiple Participation** site preference. The recommended setting is **False**.

#### See Also

- [A/B Test Participation Triggers for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_participation_triggers.htm&release=264.0.0&type=5 "A participation trigger is the shopper action that places a shopper in an A/B test, such as entering the site, viewing a category page or the homepage, or calling a pipeline. Choose the trigger that matches where shoppers see the test experience, because B2C Commerce calculates metrics only after a shopper participates.")
- [A/B Test Segments for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_segments.htm&release=264.0.0&type=5 "A test segment is a group of A/B test participants who see a specific storefront experience in B2C Commerce. Each test has a control group that sees the unchanged storefront and up to four other test segments that see changes such as different promotions, slot content, or sorting rules.")
- [Create a Customer Group in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_customer_group.htm&release=264.0.0&type=5 "Create and edit customer groups and assign customers to them for marketing.")
- [Set A/B Test Preferences in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_setting_ab_test_preferences.htm&release=264.0.0&type=5 "A/B test preferences determine the behavior of A/B tests.")