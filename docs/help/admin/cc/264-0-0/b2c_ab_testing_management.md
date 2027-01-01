---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab33f324aa334c7238588268688c1624f51fdab2b2ecd99235e5eec362d011db
title: Manage A/B Tests for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_ab_testing_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6de6d65f8c095f335afdf9066ea2da784b211da64dbc24581919f402b82cc783
description: Manage existing A/B tests by changing the configuration, or copying, deleting, pausing, stopping, or extending the test.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manage A/B Tests for B2C Commerce

Manage existing A/B tests by changing the configuration, or copying, deleting, pausing, stopping, or extending the test.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Using B2C Commerce for A/B testing is supported only for SiteGenesis and SFRA storefronts.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

For guidance on when to pause or stop a test, see [View A/B Test Results for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_viewing_ab_test_results.htm&release=264.0.0&type=5 "View the results of an A/B test to compare the control and test groups, and learn when a result is statistically significant.").

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Online Marketing** | **A/B Tests**.
2. On the A/B testing list page, click the ID of a test or select **Edit** at the end of the test's row.
    
    When you open an existing test that is running, paused, or ended, a notice explains that most changes affect the collected data and your ability to interpret the test results.
3. Choose the task to perform on the test.
    
    | Task | Steps |
    | --- | --- |
    | Change general information | On the **Details** tab, click **Edit**, modify the settings, and then save your changes. |
    | Edit test segments | Select the **Segments** tab. Edit or delete entire test segments, or remove selected experiences. |
    | Copy a test | Select **Copy** at the top of the test page, and confirm the copy. A notice confirms that the copy was created. The system copies all settings except email addresses and the start date and time. The new test appears with the ID automatically set to Copy of, followed by the copied test's original ID. To update the copy, open it, click **Edit** on the **Details** tab, change the settings, and save. |
    | Delete a test | To delete a test that you no longer use or that tested ineffective promotions, select **Delete** at the top of the test page. The test no longer appears on the A/B Tests list. |
    | Pause or resume a test | Open an ongoing test and click **Pause** at the top of the page. Click the button again to resume. Not resuming a test is the same as stopping it. You can pause a test in production or staging. Pausing a test does not extend its end date. |
    | Stop a test | Click **Edit** on the **Details** tab, change the end date to today's date or the date when you want the test to stop, and save. A stopped test no longer takes on new participants and excludes past participants who return to the site. It still collects metrics on active participant sessions until they expire. B2C Commerce saves the metrics collected before you stop the test, so you can analyze the data later. Stop a test after it reaches statistical significance or its results are clear. Also stop a test early if its test segment effects decrease revenue. |
    | Extend a test | Click **Edit** on the **Details** tab, enter a new end date and time, and save. If you extend the test before the end date, it keeps taking on new participants for a longer period. If you extend it on the end date, it can take on new participants immediately, but B2C Commerce evaluates only new sessions, not active ones. B2C Commerce doesn't adjust A/B test statistics when the dates change. |

Make changes to A/B tests on staging first. After you test, review, and approve them, replicate the tests to production. You don't need to reindex after you replicate.

Pause, stop, or extend a test in both production and staging, so that a subsequent replication doesn't override the change. A change that you make in staging takes effect in production only if you replicate the test.

#### See Also

- [View A/B Test Results for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_viewing_ab_test_results.htm&release=264.0.0&type=5 "View the results of an A/B test to compare the control and test groups, and learn when a result is statistically significant.")
- [Deploy A/B Test Experiences to Your Storefront](https://help.salesforce.com/s/articleView?id=cc.b2c_deploying_a_test_segment.htm&release=264.0.0&type=5 "After an A/B test for B2C Commerce produces the results you want, deploy the experience to your storefront by adding it to a campaign. Deploy the experience on a staging instance, not on production. Then replicate the change to production.")
- [A/B Test Import and Export for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_object_import_export.htm&release=264.0.0&type=5 "Import and export A/B test configurations in B2C Commerce to back up tests, replicate them from staging to production, or migrate them in a site import/export bundle. You don't need to recreate the tests manually in Business Manager.")