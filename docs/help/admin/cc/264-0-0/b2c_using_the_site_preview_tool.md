---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e35f08850f97ecbd4ce671ce006911a63a8688928a755940b13a8017cdfb6a9a
title: Preview a B2C Commerce Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_using_the_site_preview_tool.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_using_the_site_preview_tool.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88bf1c8bd313f376ce8f8d20a44f175d019dad5c3908740d3af11e0ce12a068e
description: Use the Site Preview Tool to see the B2C Commerce storefront based on a chosen date, for a customer group or source code, or for one segment of an A/B test.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Preview a B2C Commerce Site

Use the Site Preview Tool to see the B2C Commerce storefront based on a chosen date, for a customer group or source code, or for one segment of an A/B test.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

For [Storefront Next](https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-storefront-preview.html) and [Composable Storefront (PWA Kit)](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/storefront-preview-bm.html), use Storefront Preview instead of the Site Preview tool. These steps apply only to SFRA and Sitegenesis.

1. Select the site to view in the Site drop-down menu and then click **Toolkit** in the Business Manager navigation bar.
    
    A new tab opens showing the storefront, with the Storefront Toolkit icons in the upper right corner.
2. Click the Preview Settings icon. ![Preview Settings Tool icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_storefront_toolkit_preview_icon.jpg)
3. (Optional) Enter a date and time to see the storefront a shopper will see when a schedule is active, before that schedule goes live. Content slots, prices, and future price tables can start and stop on a schedule.
    
    The Site Preview Tool uses the date and time format for the site locale according to the corresponding definition in regional settings. If multiple locales are allowed for a site, the tool uses the current locale.
    
    If you select a date in the past, the current content shows in the storefront. If the content asset was removed, no content appears.
4. (Optional) Enter a source code or customer group.
    
    You can't select Registered and Unregistered at the same time.
    
    If source codes or customer groups that you created within the last few minutes aren't available to select, try to refresh the page or reopen the Storefront Toolkit.
5. To preview an A/B test:
    
    1. Select the A/B test.
    2. Select the A/B test segment.
    3. Enter a date that falls within the schedule of the A/B test. If you don't enter a date, the preview tool uses the test's effective date. If the test is inactive at the time you select, an error appears.
    
    If A/B tests or A/B test segments that you created within the last few minutes aren't available to select, try to refresh the page or reopen the Storefront Toolkit.
6. To test promotions using the test promotions tool, turn on **Enable Promotion Tracing** in Preview Settings, enter a Promotion Trace ID, and read the promotion messages in the Request Log. See [Test Promotions Using the Promotions Tracing Tool in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_sftk_test_promotions.htm&release=264.0.0&type=5 "Use the promotions tracing tool to test promotions before publishing them to the storefront. You can see which promotions are applicable for a particular cart. If a promotion isn’t applied to a cart, see the reasons why.").
7. (Optional) Preview future dated pricing.
    1. In the date and time fields, enter the future date you want to preview.
    2. Confirm that you’ve rebuilt the product index since importing or setting price tables.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
        
        Note For Salesforce Reference Architecture (SFRA) implementations, future pricing is only shown in the product details page. The product listing page shows current pricing only. It doesn't show future pricing.
8. Click **Preview**.
    
    The URL in the browser tab includes the date and time in the locale-specific format. For a source code or customer group preview, the storefront shows content slots, prices, and other data for the specified time. For an A/B test preview, the promotions, discounts, slots, and sorting rules related to the A/B test segment are enabled, regardless of the scheduled time of the A/B test.

#### See Also

- [Test Promotions Using the Promotions Tracing Tool in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_sftk_test_promotions.htm&release=264.0.0&type=5 "Use the promotions tracing tool to test promotions before publishing them to the storefront. You can see which promotions are applicable for a particular cart. If a promotion isn’t applied to a cart, see the reasons why.")
- [Examine Server Calls Using the Request Log in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_using_the_request_log.htm&release=264.0.0&type=5 "The Request Log shows the latest server call, plus any calls made while the log is open, including AJAX and script calls. It shows server errors and your custom log messages as they happen. To debug a script, add custom log messages and turn on custom logging in Business Manager.")