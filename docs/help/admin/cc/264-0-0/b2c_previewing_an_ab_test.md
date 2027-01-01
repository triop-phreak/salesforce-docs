---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a99bb40c786f102697ead994ca703180b306d50697659fb015dff6e208adf700
title: Preview an A/B Test in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_previewing_an_ab_test.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_previewing_an_ab_test.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7542eb55eee9bf067457a448b23f8303fd02973d16a012cffc858c269e8dbd4a
description: Use the storefront site preview controls to preview and test different test segments of A/B tests. When you preview an A/B test, B2C Commerce enables the related promotions, discounts, slots, and sorting rules for that test segment.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Preview an A/B Test in B2C Commerce

Use the storefront site preview controls to preview and test different test segments of A/B tests. When you preview an A/B test, B2C Commerce enables the related promotions, discounts, slots, and sorting rules for that test segment.

Make sure the A/B test is configured and enabled. If the test is disabled or inactive, the storefront shows an error when you preview it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Using B2C Commerce for A/B testing is supported only for SiteGenesis and SFRA storefronts.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Run the test to see whether the results match what you expect.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Online Marketing** | **A/B Tests**.
2. On the A/B testing list page, click the ID of a test, and then click the **Segments** tab.
3. Select the segment that you want to preview, then select **Preview**.
    
    The storefront opens in a new browser tab.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_tip.png)
    
    Tip To simulate different shoppers, open the storefront in several browsers. Clear cookies each time you enter the site.
4. Select the clock icon in the top-right corner of the page.
    
    ![A/B Test preview on storefront](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_ab_test_preview.png)
5. Enter values for the **Site Preview Controls**, then click **OK** to see the results.

#### See Also

- [Configure A/B Test Segments for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_an_ab_test_segment.htm&release=264.0.0&type=5 "After you create an A/B test, add test segments, set each segment's allocation, and assign the promotions, slot configurations, and sorting rules that shoppers in each segment see.")
- [Manage A/B Tests for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_management.htm&release=264.0.0&type=5 "Manage existing A/B tests by changing the configuration, or copying, deleting, pausing, stopping, or extending the test.")