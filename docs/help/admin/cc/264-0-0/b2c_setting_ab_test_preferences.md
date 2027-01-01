---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e7bf5a62a70263073600ec527332e373fa4a61864d397a4d264a3c2098b2c98
title: Set A/B Test Preferences in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_setting_ab_test_preferences.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_setting_ab_test_preferences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 538068d8a11f314cd93c1b7bde2c0b544889b5173697d163e5e0a9f1a0d0b523
description: A/B test preferences determine the behavior of A/B tests.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set A/B Test Preferences in B2C Commerce

A/B test preferences determine the behavior of A/B tests.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools**.
2. Select your site and go to **Site Preferences** | **A/B Test Preferences**.
3. Select the instance type. If you’re on a Production instance, only `Production` is available.
    
    The instance type applies immediately and affects other Business Manager modules that have settings specific to the selected instance type.
4. To turn on the A/B test in the storefront, select **True**.
5. To collect A/B test statistics based on storefront events, select **True**.
6. To copy A/B test statistics from Production to Staging every night, set **Retrieve Statistics from Production** to **True** on both the Staging and Production instances.
7. To allow multiple participations in a single A/B test segment, select **True**.
    
    If you’ve set participation expiration to `Per Customer`, select **False** to prevent the same customer from participating in multiple test segments and biasing test results.
8. Click **Apply**.

#### See Also

- [A/B Testing for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing.htm&release=264.0.0&type=5 "B2C Commerce A/B Testing lets you test different site experiences. Create and manage A/B tests, view test results, and change your site based on those results. Configure changes to your sites that affect only a subset of visitors to determine from collected data the experience that produces the best results.")
- [Create an A/B Test for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_an_ab_test.htm&release=264.0.0&type=5 "Create an A/B test to compare storefront experiences across groups of shoppers. Set the participation trigger, expiration, key metrics, schedule, and qualifying customer groups, and then configure test segments.")
- [A/B Test Participants for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_participants.htm&release=264.0.0&type=5 "Customer groups and the participation expiration determine which shoppers are in an A/B test and how long each shopper stays in the same test segment. Only shoppers who allow tracking are eligible.")