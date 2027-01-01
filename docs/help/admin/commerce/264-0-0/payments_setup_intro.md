---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 438649f932fb93a4ae0fd6b26b7c5be7279ca0e25035b185e6f69e67938c8432
title: Salesforce Payments Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_setup_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_setup_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c899eaee7abcb8f0982354408d59ad7b9e158525b0f79efa450781b55ef39c95
description: Use Salesforce Payments for easy-to-integrate payment processing for B2B and D2C Commerce and Pay Now stores.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Salesforce Payments Setup

Use Salesforce Payments for easy-to-integrate payment processing for B2B and D2C Commerce and Pay Now stores.

There are two ways to set up Payments:

- Use the Commerce Setup Assistant (recommended)—An easy, guided setup that automates many tasks.
- Use the Setup menu—A manual configuration process.

To use Pay Now on its own, only a standalone Payments license is required. To use Commerce and Payments, a combination of a Commerce and a Payments license is required. Review license and feature information in [Salesforce Payments Licenses](https://help.salesforce.com/s/articleView?id=commerce.payments_license_options.htm&type=5&language=en_US).

- **[Enable Salesforce Payments with the Commerce Setup Assistant](https://help.salesforce.com/s/articleView?id=commerce.payments_automated_setup.htm&release=264.0.0&type=5)**  
    Use the Commerce Setup Assistant to enable Salesforce Payments in B2B and D2C Commerce stores and to guide you through store creation.
- **[Enable Salesforce Payments Manually](https://help.salesforce.com/s/articleView?id=commerce.payments_manual_setup.htm&release=264.0.0&type=5)**  
    To use Salesforce Payments in B2B and D2C Commerce stores for financial transactions, first set up an Experience Cloud site as a data channel between the payment provider and Payments. Then, enable Payments for your org and assign permissions to users. Finally, follow a guided setup to create a merchant account and payment method set, which is a group of payment methods that you accept from customers.
- **[Merchant Account Considerations for Adyen and Stripe](https://help.salesforce.com/s/articleView?id=commerce.payments_merchant_account_considerations.htm&release=264.0.0&type=5)**  
    Before you configure merchant accounts in a B2B Commerce or Pay Now store, understand how your Salesforce org type determines whether you use live or test accounts for Adyen and Stripe.
- **[Domain Registration for Apple Pay, Google Pay, and Link](https://help.salesforce.com/s/articleView?id=commerce.payments_domain_reg_for_express_methods.htm&release=264.0.0&type=5)**  
    To accept Apple Pay, Google Pay, or Link (Stripe only) as payment methods, register your store’s domain name with Stripe or Adyen. Register your domain for each Salesforce Payments merchant account that accepts one of these payment methods. For example, to support Apple Pay on 25 merchant accounts, register 25 times.
- **[Verify Google Pay Setup for Use with Payments](https://help.salesforce.com/s/articleView?id=commerce.payments_google_pay_setup.htm&release=264.0.0&type=5)**  
    To make sure customers can select Google Pay at checkout, add it as a payment method when you set up a merchant account.
- **[Salesforce Payments Merchant Accounts and Payment Methods](https://help.salesforce.com/s/articleView?id=commerce.payments_merchacct_pms_overview.htm&release=264.0.0&type=5)**  
    To use Salesforce Payments as your payment service, configure a merchant account and add payment methods to that account. If you are using Payments with a B2B, D2C, or Pay Now store, complete these tasks when you configure store checkout. If you are using Payments independent of any store configuration, complete these tasks from the Payments app.
- **[Manual Capture for Payment Processing](https://help.salesforce.com/s/articleView?id=commerce.payments_manual_capture.htm&release=264.0.0&type=5)**  
    Manual capture lets you authorize a payment, and then capture that payment at a later time. Capturing payments manually gives you more control and flexibility over the payment process.