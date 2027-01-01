---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bbcc2b1747f8d39ef0c140ecdaf5e00d84d5e51e1adf10a8567bf9d3c49da96
title: Configure Salesforce Payments with Stripe for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configure_salesforce_payments_with_stripe.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configure_salesforce_payments_with_stripe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc4dbf2170e2128a9c2b692b5c282a4d3aa7e54f17c924b765a52a5337547baa
description: Configure Stripe merchant accounts with Salesforce Payments in any B2C Commerce sandbox, staging, development, or production instance. Stripe merchant accounts that you create in a B2C Commerce instance can operate in both test and live mode.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Salesforce Payments with Stripe for B2C Commerce

Configure Stripe merchant accounts with Salesforce Payments in any B2C Commerce sandbox, staging, development, or production instance. Stripe merchant accounts that you create in a B2C Commerce instance can operate in both test and live mode.

Salesforce recommends first creating a test merchant accounts in your staging instance. Then replicate the merchant account to your development and production instances. After you replicate your merchant account across instances, choose whether an instance uses test or live mode. Perform test transactions on your staging and development instances and real transactions on your production instance.

To perform transactions in test mode only, conclude the onboarding process after providing the email address associated with your Stripe user account. Providing personal or financial information isn’t required to use your Stripe account in test mode.

To transact real funds in live mode, fully onboard your Stripe merchant account, including providing accurate business and customer information.

- **[Associate a Stripe Merchant Account with Your B2C Commerce Instance Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_associate_stripe_merchant_account.htm&release=264.0.0&type=5)**  
    To use Salesforce Payments with Stripe, create a Stripe merchant account directly from your B2C Commerce instance. You can also use a Stripe merchant account that’s already associated with a B2C Commerce instance.
- **[Onboard Your Stripe Merchant Account for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_onboard_a_stripe_merchant_account.htm&release=264.0.0&type=5)**  
    After you associate a Stripe merchant account with your B2C Commerce instance onboard the account. The Stripe onboarding process collects business information such as names, addresses, and bank accounts. The steps vary based on the merchant account country.