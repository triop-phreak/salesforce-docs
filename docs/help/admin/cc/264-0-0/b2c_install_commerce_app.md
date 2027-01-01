---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbdc880fbcc7e1965dd6615543901a6fbaad13189cf5276641a425680f2c6c06
title: Install a Commerce App for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_install_commerce_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_install_commerce_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b02d2be38a79439c136163aeef907c1b1e7173590fb718c317d6d1757ac4edf0
description: Install and configure a Commerce app in Business Manager to add domain functionality to your Storefront Next site.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Install a Commerce App for B2C Commerce

Install and configure a Commerce app in Business Manager to add domain functionality to your Storefront Next site.

1. Set up Storefront Next.
    1. To create a storefront with a GitHub repository, see [Create Storefront Next in Business Manager with a GitHub Repository](https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-quick-start-create-bm-github.html).
    2. To create a storefront with local code, see [Create Storefront Next in Business Manager with Local Code](https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-quick-start-create-bm.html). If you create a storefront with local code, Salesforce can’t automate pull requests against your storefront repository when you install a Commerce app.
2. Install a Commerce app.
    
    1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Commerce Apps** | **App Catalog**.
    2. Click **Browse All Apps**.
    3. Find the app that you want to use and click **Install**.
    
    After you install a Commerce app, Salesforce creates a pull request in your storefront’s repository.
3. To make sure that your storefront includes all the relevant app extensions, review, test, and merge the pull request.
4. Configure the app.
    
    For:
    
    - Approaching Discounts, see [Create a Promotion in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_promotion.htm&language=en_US).
    - Basic Shipping, see [Manage Shipping Methods in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_managing_shipping_methods.htm&language=en_US).
    - Commerce Delivery Service, see [Configure Commerce Delivery Service for B2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.om_configure_commerce_delivery_service.htm&language=en_US).
    - Contentful Integration, see [Integrate Contentful Content with Storefront Next](https://help.salesforce.com/s/articleView?id=cc.b2c_contentful_commerce_app.htm&release=264.0.0&type=5 "Show Contentful content on your Storefront Next pages in B2C Commerce. First, install the Contentful Integration Commerce app and connect it to your Contentful environment.").
    - Custom apps, see [Salesforce Developer Documentation](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/developer-workflow.html).
    - Partner apps, see your provider’s documentation.
    - Salesforce Flat Tax, see [Manage Taxes in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_managing_taxes.htm&language=en_US).
    - Salesforce Payments, see [Set Up Salesforce Payments for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_setting_up_salesforce_payments.htm&language=en_US).
5. Choose where app components appear on your storefront.
    
    See [Customize Where Commerce App Components Appear on Your B2C Storefront](https://help.salesforce.com/s/articleView?id=cc.b2c_commerce_app_storefront_display.htm&language=en_US).

#### See Also

- [Commerce Apps for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_commerce_apps.htm&release=264.0.0&type=5 "Manage checkout integrations from a single workspace. Commerce Apps combines APIs, back-end code, and UI components to integrate native Salesforce, partner, and custom solutions into the B2C Commerce platform.")
- [Uninstall a Commerce App from B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_disable_commerce_app.htm&release=264.0.0&type=5 "Uninstall a Commerce app in Business Manager to remove domain functionality from your Storefront Next site.")