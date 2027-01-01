---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b05cf4c1aff27ae5f865d7334e438a510600c793b803e14cdfb45511800597c
title: Activate a Payment Method for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_activate_payment_method.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_activate_payment_method.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93805e01b301805433f5c95c9c3672150e8c1f86663af99f1d10d149d410d501
description: Activate the payment methods you want to offer shoppers in your Storefront Reference Architecture (SFRA), Composable Storefront, or Storefront Next site. Offer Checkout, Express Checkout, or both.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Activate a Payment Method for B2C Commerce

Activate the payment methods you want to offer shoppers in your Storefront Reference Architecture (SFRA), Composable Storefront, or Storefront Next site. Offer Checkout, Express Checkout, or both.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Ordering** | **Salesforce Payments**.
2. Click **Configure** and select the payment methods you want to offer.
    
    Select Checkout, Express Checkout, or both. Before activating Express Checkout, see [Express Checkout Considerations for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_express_checkout_considerations.htm&release=264.0.0&type=5 "Although Express Checkout is often faster and easier to use than the Checkout payment method, features such as coupons, gift wrapping, shopper product customization, and gift card redemption aren’t always a good fit for Express Checkout.").
    
    ![Activate a payment method.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_activate_payment_method.png)
3. Click **Next**.
    
    If you activate Express Checkout, B2C Commerce enables the credit card payment method for Express Checkout transactions. Many Express Checkout payment methods, such as Apple Pay and Google Pay, use credit cards. Enabling Express Checkout has no effect on the methods enabled for Checkout.
4. Click **Activate**.

#### See Also

- [Configure Payment Methods for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_payment_methods.htm&release=264.0.0&type=5 "Configure payment methods for each payment zone based on your payment provider, region, and currency configuration. The checkout and express checkout payment methods that you configure appear on the checkout page in your Storefront Reference Architecture (SFRA), Composable Storefront, or Storefront Next site.")
- [Deactivate a Payment Method for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_deactivate_payment_method.htm&release=264.0.0&type=5 "Disable payment methods from appearing in your Storefront Reference Architecture (SFRA), Composable Storefront, or Storefront Next site.")