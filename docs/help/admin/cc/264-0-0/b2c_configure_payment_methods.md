---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 281bbe2901cd351e618e7d0a97a7632c00eee9dcffe466ab71cbbc43082789e0
title: Configure Payment Methods for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configure_payment_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configure_payment_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9eadc53776549a8b2c826dce4927f41d7b634ecdfb2134147f96e5f981416e87
description: Configure payment methods for each payment zone based on your payment provider, region, and currency configuration. The checkout and express checkout payment methods that you configure appear on the checkout page in your Storefront Reference Architecture (SFRA), Composable Storefront, or Storefront Next site.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Payment Methods for B2C Commerce

Configure payment methods for each payment zone based on your payment provider, region, and currency configuration. The checkout and express checkout payment methods that you configure appear on the checkout page in your Storefront Reference Architecture (SFRA), Composable Storefront, or Storefront Next site.

Before adding payment methods to a payment zone, make sure that your merchant account has at least one checkout type enabled.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Commerce Apps** | **App Catalog**.
2. In the Installed Apps section, for Salesforce Payments, click **Manage**.
3. In the Merchant Account card, select a payment zone.
    
    The payment zone you select determines the available payment methods.
4. To add checkout payment methods, in the Checkout Payment Methods card, select **Add Checkout Payment**.
    
    ![Add a checkout payment method.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_checkout_payment_method.png)
5. To add express checkout payment methods, in the Express Payment Methods card, select **Add Express Payment**.
    
    ![Add an express checkout payment method.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_express_payment_method.png)
6. Choose which payment methods you want to offer.
    
    Offer at least one Checkout payment method. You can deselect all Express Checkout payment methods. Your site can use multiple currencies. During checkout, payment is based on the currency of the shopper's basket. See [Multi-Currency Sites in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_multi_currency_sites.htm&language=en_US).
7. Save your changes.

#### See Also

- [Organize Payment Methods for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_organize_payment_methods.htm&release=264.0.0&type=5 "Arrange the sequence of payment methods to highlight preferred options to your shoppers on the checkout page in your Storefront Reference Architecture (SFRA), Composable Storefront, or Storefront Next site. The payment methods available in your storefront depend on your payment provider, region, and currency configuration.")