---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 867fd802d6acda206ee3a8cbbf3aca0ea127740151d77eb0170382b3c37e7e17
title: A/B Testing for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_ab_testing.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd058010944a3d2580ff023fb22e88552735432d8740e5b3e12a1be165b95186
description: B2C Commerce A/B Testing lets you test different site experiences. Create and manage A/B tests, view test results, and change your site based on those results. Configure changes to your sites that affect only a subset of visitors to determine from collected data the experience that produces the best results.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# A/B Testing for B2C Commerce

B2C Commerce A/B Testing lets you test different site experiences. Create and manage A/B tests, view test results, and change your site based on those results. Configure changes to your sites that affect only a subset of visitors to determine from collected data the experience that produces the best results.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Using B2C Commerce for A/B testing is supported only for SiteGenesis and SFRA storefronts.

A/B tests offer these benefits.

- Data-driven decisions—B2C Commerce calculates a confidence level showing whether differences in results are due to the tested change and not random chance.
- Flexible testing scope—use promotions, slot configurations, sorting rules, keyword search sorting rules, and search preferences against a control group to determine which version drives better results.
- Trackable metrics—select what to measure, such as revenue, conversion rate, or orders to align tests to specific business goals.
- Controlled rollout—divide shoppers into segments, including a control group. This division enables B2C Commerce to preserve the current experience as a baseline while you evaluate the changes in the results.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important A/B tests take precedence relative to promotions available in Salesforce B2C Commerce.

## A/B Testing Versus Personalization

Although the effect is similar, A/B testing segments are different from personalization segments for B2C Commerce. Personalization of a site uses customer groups, so you define the criteria for the segments. A/B tests serve a different purpose than personalization. A/B test segments run at random, and collect metrics to help determine which experience performs the best according to one or more segment criteria. With both, the user sees an experience that is potentially different than other users.

- **[Create an A/B Test for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_an_ab_test.htm&release=264.0.0&type=5)**  
    Create an A/B test to compare storefront experiences across groups of shoppers. Set the participation trigger, expiration, key metrics, schedule, and qualifying customer groups, and then configure test segments.
- **[Configure A/B Test Segments for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_an_ab_test_segment.htm&release=264.0.0&type=5)**  
    After you create an A/B test, add test segments, set each segment's allocation, and assign the promotions, slot configurations, and sorting rules that shoppers in each segment see.
- **[A/B Test Participants for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_participants.htm&release=264.0.0&type=5)**  
    Customer groups and the participation expiration determine which shoppers are in an A/B test and how long each shopper stays in the same test segment. Only shoppers who allow tracking are eligible.
- **[A/B Test Participation Triggers for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_participation_triggers.htm&release=264.0.0&type=5)**  
    A participation trigger is the shopper action that places a shopper in an A/B test, such as entering the site, viewing a category page or the homepage, or calling a pipeline. Choose the trigger that matches where shoppers see the test experience, because B2C Commerce calculates metrics only after a shopper participates.
- **[A/B Test Segments for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_segments.htm&release=264.0.0&type=5)**  
    A test segment is a group of A/B test participants who see a specific storefront experience in B2C Commerce. Each test has a control group that sees the unchanged storefront and up to four other test segments that see changes such as different promotions, slot content, or sorting rules.
- **[A/B Test Rank Precedence for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_rank_precedence.htm&release=264.0.0&type=5)**  
    When multiple promotions apply at the same time, B2C Commerce uses rank to decide which takes precedence. Promotions in an A/B test segment always outrank promotions outside the test. Within a test, promotions apply from lowest rank value to highest, and promotions with no rank (NONE) apply last.
- **[A/B Test Sorting Rule Inheritance for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_sorting_rule_inheritance.htm&release=264.0.0&type=5)**  
    Sorting rules that you assign to categories in an A/B test follow the same inheritance as sorting rules in a campaign. To get the result you want, assign rules only to the categories whose rule changes, and let the other categories inherit.
- **[A/B Test Key Metrics for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_metrics.htm&release=264.0.0&type=5)**  
    B2C Commerce A/B testing collects basket, checkout, order, revenue, and discount metrics for each test segment. The key metric you choose appears at the top of the test results and triggers the confidence level email.
- **[Preview an A/B Test in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_previewing_an_ab_test.htm&release=264.0.0&type=5)**  
    Use the storefront site preview controls to preview and test different test segments of A/B tests. When you preview an A/B test, B2C Commerce enables the related promotions, discounts, slots, and sorting rules for that test segment.
- **[Manage A/B Tests for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_management.htm&release=264.0.0&type=5)**  
    Manage existing A/B tests by changing the configuration, or copying, deleting, pausing, stopping, or extending the test.
- **[A/B Test Import and Export for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_object_import_export.htm&release=264.0.0&type=5)**  
    Import and export A/B test configurations in B2C Commerce to back up tests, replicate them from staging to production, or migrate them in a site import/export bundle. You don't need to recreate the tests manually in Business Manager.
- **[View A/B Test Results for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_viewing_ab_test_results.htm&release=264.0.0&type=5)**  
    View the results of an A/B test to compare the control and test groups, and learn when a result is statistically significant.
- **[A/B Test Examples for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_examples.htm&release=264.0.0&type=5)**  
    Review examples of A/B tests for promotions, content slots, search sorting, and product templates.
- **[Deploy A/B Test Experiences to Your Storefront](https://help.salesforce.com/s/articleView?id=cc.b2c_deploying_a_test_segment.htm&release=264.0.0&type=5)**  
    After an A/B test for B2C Commerce produces the results you want, deploy the experience to your storefront by adding it to a campaign. Deploy the experience on a staging instance, not on production. Then replicate the change to production.
- **[A/B Testing for B2C Commerce Known Issues](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_known_issues.htm&release=264.0.0&type=5)**  
    Known issues affect how B2C Commerce assigns shoppers to A/B tests, counts metrics, and applies test experiences. Review them before you interpret test results.
- **[Custom A/B Testing and Caching for Developers in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_for_developers.htm&release=264.0.0&type=5)**  
    To use more than promotions, sorting rules, and slots to create a unique A/B testing user experience, use the Salesforce B2C Commerce APIs. Configure page caching so that A/B test experiences display correctly.