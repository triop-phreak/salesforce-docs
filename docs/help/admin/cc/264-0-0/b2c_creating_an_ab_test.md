---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e35b28cef8f2d300d6d4bd49fc7ff8f6d1b17bc92843ffc63fc1dfc0eb507a5
title: Create an A/B Test for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_an_ab_test.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_an_ab_test.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82ae10febb29519bd15aafc9331c8fd31f8761d15e8cfeb211f565d0f699cd3d
description: Create an A/B test to compare storefront experiences across groups of shoppers. Set the participation trigger, expiration, key metrics, schedule, and qualifying customer groups, and then configure test segments.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create an A/B Test for B2C Commerce

Create an A/B test to compare storefront experiences across groups of shoppers. Set the participation trigger, expiration, key metrics, schedule, and qualifying customer groups, and then configure test segments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Using B2C Commerce for A/B testing is supported only for SiteGenesis and SFRA storefronts.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Only shoppers for whom tracking is allowed are eligible for A/B tests. Check your site's tracking privacy settings before you create a test. See [Set Privacy Preferences for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_setting_privacy_preferences.htm&release=264.0.0&type=5 "When shoppers visit a Salesforce B2C Commerce storefront, connected systems can collect and process their behavior and personal data to enhance the shopper experience. However, some shoppers can decide that they don’t want the merchant to collect their personal information.").

Turn on A/B testing for your site. Set **Enable in Storefront** and **Enable Statistics Collection** to **True**, and set **Allow Multiple Participation** to **False**. See [Set A/B Test Preferences in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_setting_ab_test_preferences.htm&release=264.0.0&type=5 "A/B test preferences determine the behavior of A/B tests.").

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Online Marketing** | **A/B Tests**.
2. Click **New**.
3. On the A/B test page, under **General Information**, add values for each field.
    
    - **A/B Test ID**—enter a unique ID or accept the automatically generated one.
    - **Enable A/B Test**—select this checkbox to turn on the test.
    - **Description** (Optional)—enter a description for the A/B test.
    - **Email Addresses (for Notifications)**—enter email addresses for notifications. B2C Commerce sends an email when the test ends, when the results become statistically significant, and when the test is paused or resumed. Emails are sent hourly.
    - **Tags**—enter one or more tags, separated by a comma. Use tags to group similar tests and find them easily in the A/B dashboard.
    - **Participation Trigger**—enter the event that initiates the A/B test from the dropdown list. If you select Category Page View, enter a category in the **Categories**. If you select Pipeline Call, enter a pipeline in the **Pipeline** field. For details about each trigger, see [A/B Test Participation Triggers for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_participation_triggers.htm&release=264.0.0&type=5 "A participation trigger is the shopper action that places a shopper in an A/B test, such as entering the site, viewing a category page or the homepage, or calling a pipeline. Choose the trigger that matches where shoppers see the test experience, because B2C Commerce calculates metrics only after a shopper participates.").
    - **Participation Expiration**—enter when participants expire from the test. For details about each option, see [A/B Test Participants for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_participants.htm&release=264.0.0&type=5 "Customer groups and the participation expiration determine which shoppers are in an A/B test and how long each shopper stays in the same test segment. Only shoppers who allow tracking are eligible.").
    - **Key Metrics**—select the metrics to track for this test. For descriptions of each metric, see [A/B Test Key Metrics for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_metrics.htm&release=264.0.0&type=5 "B2C Commerce A/B testing collects basket, checkout, order, revenue, and discount metrics for each test segment. The key metric you choose appears at the top of the test results and triggers the confidence level email.").
4. Under **Scheduling**, specify the start and end date and time.
    
    An A/B test can last up to 90 days. A test ends automatically on its end date unless you disable it. How long to run a test depends on your average number of daily visitors, the percent of visitors included in the test, and other external factors. In general, run the test until it reaches statistical significance or until it's clear that it won't. For more about statistical significance, see [View A/B Test Results for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_viewing_ab_test_results.htm&release=264.0.0&type=5 "View the results of an A/B test to compare the control and test groups, and learn when a result is statistically significant.").
5. Under **Qualifiers**, select the plus sign to open the **Select Customer Groups** page.
    
    If you require membership in all selected customer groups, select **Qualifying Customer Must Belong to All Selected Customer Groups**. If you don't select the checkbox, membership in only one customer group qualifies the customer. For more about how customer groups define test participants, see [A/B Test Participants for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_participants.htm&release=264.0.0&type=5 "Customer groups and the participation expiration determine which shoppers are in an A/B test and how long each shopper stays in the same test segment. Only shoppers who allow tracking are eligible.").
6. Add the customer groups to include in the test.
    
    To search for a group, type the name in the search field or select one or more groups from the list.
7. Save your changes.
    
    Two other tabs, **Segments** and **Results**, become available.

Create test segments for this A/B test. See [Configure A/B Test Segments for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_an_ab_test_segment.htm&release=264.0.0&type=5 "After you create an A/B test, add test segments, set each segment's allocation, and assign the promotions, slot configurations, and sorting rules that shoppers in each segment see.").

#### See Also

- [Configure A/B Test Segments for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_an_ab_test_segment.htm&release=264.0.0&type=5 "After you create an A/B test, add test segments, set each segment's allocation, and assign the promotions, slot configurations, and sorting rules that shoppers in each segment see.")
- [Preview an A/B Test in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_previewing_an_ab_test.htm&release=264.0.0&type=5 "Use the storefront site preview controls to preview and test different test segments of A/B tests. When you preview an A/B test, B2C Commerce enables the related promotions, discounts, slots, and sorting rules for that test segment.")
- [A/B Test Examples for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_examples.htm&release=264.0.0&type=5 "Review examples of A/B tests for promotions, content slots, search sorting, and product templates.")
- [Set A/B Test Preferences in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_setting_ab_test_preferences.htm&release=264.0.0&type=5 "A/B test preferences determine the behavior of A/B tests.")