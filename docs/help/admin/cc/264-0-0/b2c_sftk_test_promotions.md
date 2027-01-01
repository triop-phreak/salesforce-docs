---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83851a369f297d5ccc462d6e0f9747f939cca47c7637318e44b2b91c75ee5618
title: Test Promotions Using the Promotions Tracing Tool in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_sftk_test_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_sftk_test_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a008fa6d6bd76f0236424e0e58e4a89a77648a69c0e9b6f128495e7573376a6
description: Use the promotions tracing tool to test promotions before publishing them to the storefront. You can see which promotions are applicable for a particular cart. If a promotion isn’t applied to a cart, see the reasons why.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Test Promotions Using the Promotions Tracing Tool in B2C Commerce

Use the promotions tracing tool to test promotions before publishing them to the storefront. You can see which promotions are applicable for a particular cart. If a promotion isn’t applied to a cart, see the reasons why.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Because the Storefront Toolkit is available only in staging and development environments, you can trace promotions only on staging and development, not on production. Tracing works on the cart only, not on Product Detail or Product List pages.

1. Make sure you enable the promotions you want to test and assign them to active campaigns. See [Create a Promotion in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_promotion.htm&release=264.0.0&type=5 "To create product, shipping, and order promotions, the overall steps are the same, but with different rule specifications.") and [Create a Campaign in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_campaign.htm&release=264.0.0&type=5 "A campaign acts as a wrapper for your promotions and qualifiers. When you create a campaign, define a schedule and qualifiers for an entire group of promotions or slot configurations.").
    
    you have a promotion that discounts an order by 20 percent for a purchase of at least $200 in men’s clothing.
2. Launch the storefront. Select the site and click **Toolkit**, so the Preview Settings icon is available.
3. Add products to the cart and then navigate to the cart.
4. Enable promotion tracing:
    1. Click the Preview Settings Tool icon. ![Preview Settings Tool icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_storefront_toolkit_preview_icon.jpg).
    2. Select **Enable Promotion Tracing** and enter a Promotion Trace ID.
        
        Use the Promotion Trace ID to track promotion log messages in the Request Log.
    3. Click **Preview**.
        
        Log messages are saved to the Request Log. Messages indicate the promotions applied to the cart and those evaluated but not applied.
5. To open the Request Log, click the Request Log icon. ![Request Log icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_storefront_toolkit_request_log_icon.jpg)
6. Search the Request Log for the Promotion Trace ID.
    
    In an environment with many promotions, the entire Request Log sometimes isn’t visible in the Request Log window. We recommend that you copy the log to a text editor and search for the Promotion Trace ID there.
    
    if you entered TraceTest for the Promotion Trace ID, search for TraceTest.
7. To convert the results to a readable format, copy the block containing the promotion test information to any JSON parser.
    
    Promotions are reported as follows:
    
    - applicablePromotions: Promotions that a shopper is eligible for based on the context and products in the cart, for example, time, customer group assignment, or source code entry.
    - qualifiedPromotions: Promotions that a shopper is eligible for based on the qualifying products in the cart before the promotions are processed through the ranking and exclusivity algorithm.
    - appliedPromotions: Promotions applied to the cart after the promotions are processed through the ranking and exclusivity algorithm.
    
    opening this log message in a JSON parser makes it clear that the 20 percent off order promotion wasn’t applied because the $200 threshold wasn’t met. ![JSON Parser example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_storefront_toolkit_json_parser.png)
    
    If conditions are met for the promotion, the log message displayed in the JSON parser indicates that the discount was applied.

#### See Also

- [Preview a B2C Commerce Site](https://help.salesforce.com/s/articleView?id=cc.b2c_using_the_site_preview_tool.htm&release=264.0.0&type=5 "Use the Site Preview Tool to see the B2C Commerce storefront based on a chosen date, for a customer group or source code, or for one segment of an A/B test.")
- [Examine Server Calls Using the Request Log in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_using_the_request_log.htm&release=264.0.0&type=5 "The Request Log shows the latest server call, plus any calls made while the log is open, including AJAX and script calls. It shows server errors and your custom log messages as they happen. To debug a script, add custom log messages and turn on custom logging in Business Manager.")