---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7c0539a57703f8c4c2ab6c1d38227af0552fbe98b43630b89bf3c94ac4fc51e
title: Payment Service Provider Configuration for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_salesforce_payments_platform_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_salesforce_payments_platform_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f29ec7fb48d4019d4cbb44af35f0bd1a0b156684080231d1fb14ed317f38186
description: Configure your Storefront Reference Architecture (SFRA), Composable Storefront, or Storefront Next site with Adyen or Stripe. You can also configure PayPal in addition to either payment gateway.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Payment Service Provider Configuration for B2C Commerce

Configure your Storefront Reference Architecture (SFRA), Composable Storefront, or Storefront Next site with Adyen or Stripe. You can also configure PayPal in addition to either payment gateway.

- **[Salesforce Payment Platforms and Services for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_salesforce_payments_platforms_services.htm&release=264.0.0&type=5)**  
    Salesforce Payments supports these Payment Service Providers (PSPs) and payment methods for B2C Commerce.
- **[Configure Salesforce Payments with Adyen for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_salesforce_payments_with_adyen.htm&release=264.0.0&type=5)**  
    Integrate your existing Adyen merchant accounts into Salesforce Payments in any B2C Commerce sandbox, staging, development, or production instance. Connect any B2C Commerce instance to a test or live Adyen merchant account.
- **[Configure Salesforce Payments with Stripe for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_salesforce_payments_with_stripe.htm&release=264.0.0&type=5)**  
    Configure Stripe merchant accounts with Salesforce Payments in any B2C Commerce sandbox, staging, development, or production instance. Stripe merchant accounts that you create in a B2C Commerce instance can operate in both test and live mode.
- **[Configure Salesforce Payments with PayPal for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_salesforce_payments_with_paypal.htm&release=264.0.0&type=5)**  
    Configure the PayPal Payment Service Provider (PSP) with Salesforce Payments for B2C Commerce.
- **[Remove a Merchant Account from B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_remove_account_association.htm&release=264.0.0&type=5)**  
    Remove a merchant account from your B2C Commerce instance to end the association between them. You can't remove a merchant account that serves as the default for a payment zone until you reassign that default to a different merchant account. After removal, B2C Commerce clears the account from all payment zones.
- **[Configure Payment Zones for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_payments_zones.htm&release=264.0.0&type=5)**  
    Create payment zones to assign payment methods to specific currencies and countries for B2C Commerce. After you create a payment zone, assign it to a merchant account. Then, select the payment methods for the zone.