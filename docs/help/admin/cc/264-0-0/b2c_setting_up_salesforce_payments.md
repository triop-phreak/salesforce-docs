---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5708d661fca15ab71f029d0d4439621e4d35aba68581248e69b59c9d2ff47e41
title: Set Up Salesforce Payments for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_setting_up_salesforce_payments.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_setting_up_salesforce_payments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d758e438da61d092797905dc3a70c5b645238826ba0109e1cd086dbbf801dd3
description: Salesforce Payments is a native checkout solution that supports Adyen, Stripe, and PayPal payment gateways and multiple payment methods. Salesforce Payments is available in Storefront Reference Architecture (SFRA), Composable Storefront, Storefront Next, and SiteGenesis.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Up Salesforce Payments for B2C Commerce

Salesforce Payments is a native checkout solution that supports Adyen, Stripe, and PayPal payment gateways and multiple payment methods. Salesforce Payments is available in Storefront Reference Architecture (SFRA), Composable Storefront, Storefront Next, and SiteGenesis.

Prerequisite:

To purchase a Salesforce Payments + Commerce license and enable Salesforce Payments, contact your Salesforce account executive.

1. Install Salesforce Payments.
    
    See [Install a Commerce App for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_install_commerce_app.htm&release=264.0.0&type=5 "Install and configure a Commerce app in Business Manager to add domain functionality to your Storefront Next site.").
2. Configure Salesforce Payments for your storefront.
    1. To use Salesforce Payments with an SFRA 7.0 Storefront, install the `plugin_salesforcepayments` cartridge.
        
        See [Install the Salesforce Payments Plug-In for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_install_salesforce_payment_plugin.htm&language=en_US).
    2. To use Salesforce Payments with a Composable Storefront, see [Configure Salesforce Payments for Your B2C Commerce Composable Storefronts](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/salesforce-payments.html).
    3. To use Salesforce Payments with Storefront Next, see [Configure Salesforce Payments for Storefront Next](https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-salesforce-payments.html).
    4. To use Salesforce Payments with SiteGenesis, see [SiteGenesis Configuration for Salesforce Payments](https://help.salesforce.com/s/articleView?id=cc.b2c_add_salesforce_payments_functionality_to_site_genesis.htm&release=264.0.0&type=5 "With some limitations, add Salesforce Payments to SiteGenesis on your B2C Commerce site.").
3. Configure a payment zone.
    
    See [Configure Payment Zones for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_payments_zones.htm&language=en_US).
4. Configure a merchant account.
    
    You can configure merchant accounts for either Adyen or Stripe. You can also configure PayPal in addition to Adyen or Stripe.
    
    1. To configure Salesforce Payments with Adyen, see [Configure Salesforce Payments with Adyen for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_salesforce_payments_with_adyen.htm&language=en_US).
    2. To configure Salesforce Payments with Stripe, see [Configure Salesforce Payments with Stripe for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_salesforce_payments_with_stripe.htm&language=en_US).
    3. (Optional) To configure Salesforce Payments with PayPal, see [Configure Salesforce Payments with PayPal for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_salesforce_payments_with_paypal.htm&language=en_US).
5. Configure payment methods.
    1. Activate a payment method.
        
        See [Activate a Payment Method for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_activate_payment_method.htm&release=264.0.0&type=5 "Activate the payment methods you want to offer shoppers in your Storefront Reference Architecture (SFRA), Composable Storefront, or Storefront Next site. Offer Checkout, Express Checkout, or both.").
    2. Configure checkout and express checkout payment methods.
        
        See [Configure Payment Methods for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_payment_methods.htm&release=264.0.0&type=5 "Configure payment methods for each payment zone based on your payment provider, region, and currency configuration. The checkout and express checkout payment methods that you configure appear on the checkout page in your Storefront Reference Architecture (SFRA), Composable Storefront, or Storefront Next site.").
    3. Arrange the sequence of payment methods that appear on your storefront.
        
        See [Organize Payment Methods for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_organize_payment_methods.htm&release=264.0.0&type=5 "Arrange the sequence of payment methods to highlight preferred options to your shoppers on the checkout page in your Storefront Reference Architecture (SFRA), Composable Storefront, or Storefront Next site. The payment methods available in your storefront depend on your payment provider, region, and currency configuration.").
    4. Choose where app components appear on your storefront.
        
        See [Customize Where Commerce App Components Appear on Your B2C Storefront](https://help.salesforce.com/s/articleView?id=cc.b2c_commerce_app_storefront_display.htm&release=264.0.0&type=5 "Choose where Commerce app components appear on your Storefront Reference Architecture (SFRA), Composable Storefront, or Storefront Next site.").
6. Configure advanced payment settings.
    1. Set the instance to process live or test payments.
        
        See [Set the Payments Instance Status for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_set_instance_status.htm&release=264.0.0&type=5 "Choose whether your B2C Commerce instance processes test or live payments.").
    2. Set the payment capture timing.
        
        See [Set the Payment Capture Timing for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_payment_card_capture_timing.htm&release=264.0.0&type=5 "Choose when to capture and disburse a payment from the payment issuer to the merchant acquirer for your B2C storefront.").
    3. Set the saved payment credentials.
        
        See [Set the Saved Payment Credentials for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_payment_card_credential_storage.htm&release=264.0.0&type=5 "Choose how Salesforce Payments uses stored credit card credentials.").
    4. Set the customer statement descriptor.
        
        See [Set the Customer Statement Descriptor for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_set_customer_statement_descriptor.htm&release=264.0.0&type=5 "Customize the description that appears on a customer’s statement to identify the source of the charge, using a different description for each site in your realm. When shoppers recognize the charge, they’re less likely to file disputes or request chargebacks.").
7. Validate payments.
    
    See [Validate Payments for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_validate_payments_in_test_and_live_modes.htm&language=en_US).
8. If you configured Salesforce Payments with PayPal, test PayPal payments.
    
    See [Test a PayPal Configuration](https://help.salesforce.com/s/articleView?id=cc.b2c_test_a_paypal_configuration.htm&language=en_US).

#### See Also

- [Salesforce Payment Platforms and Services for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_salesforce_payments_platforms_services.htm&release=264.0.0&type=5 "Salesforce Payments supports these Payment Service Providers (PSPs) and payment methods for B2C Commerce.")