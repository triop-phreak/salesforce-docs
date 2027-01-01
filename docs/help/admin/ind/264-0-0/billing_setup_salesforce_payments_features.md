---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9428688ddd888fa03798c78b19930d5022a9fff81d99e8eae2a94b72b3331823
title: Set Up Payment Features for Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_setup_salesforce_payments_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_setup_salesforce_payments_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2245bae271a9571970f708e0103ab0768e443eab5f23595197ffac5c4830a88b
description: Set up Payments to streamline the management of the entire payment lifecycle. By establishing a secure connection with native and third-party payment providers, you can directly process payments for customer transactions within your Salesforce environment.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Payment Features for Revenue Cloud

Set up Payments to streamline the management of the entire payment lifecycle. By establishing a secure connection with native and third-party payment providers, you can directly process payments for customer transactions within your Salesforce environment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Revenue Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To integrate a native payment gateway, you have two options. Use Salesforce Payments, which runs on Stripe and is available with the <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a> on a cost-per-transaction basis. Or, connect your own Adyen account, contracted directly with Adyen.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr></tbody></table>

This flowchart shows how a user with the Payment Admin permission set can set up Payments in Revenue Cloud.

![Business process for setting up Payments in Billing by a Payment Admin user](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_payments_flowchart_payment_admin.png)

- **[Configure Salesforce Payments](https://help.salesforce.com/s/articleView?id=ind.billing_configure_salesforce_payments.htm&release=264.0.0&type=5)**  
    To use Salesforce Payments for financial transactions, set up an Experience Cloud site and enable Payments for your org. Then, use a guided setup to create a merchant account and payment methods.
- **[Set Up Native Payment Gateways by Using Salesforce Payments](https://help.salesforce.com/s/articleView?id=ind.billing_setup_payments_merchant_accounts.htm&release=264.0.0&type=5)**  
    Accept electronic payments from your customers on Stripe and Adyen payment gateways by using the Salesforce Payments native payment service. Create new Stripe merchant accounts or connect your existing Adyen merchant accounts by using Salesforce Payments.
- **[Set Up Third-Party Payment Gateways](https://help.salesforce.com/s/articleView?id=ind.billing_setup_third_party_payments.htm&release=264.0.0&type=5)**  
    Bring your own third-party payment gateways to process payments and issue refunds. Set up and add external payment gateways, and then connect them to Billing.
- **[Configure Payment Features in Billing](https://help.salesforce.com/s/articleView?id=ind.billing_setup_payments_configure.htm&release=264.0.0&type=5)**  
    Set up Billing to automatically create payment schedules and payment schedule items for posted invoices, share payment accounts, retry failed payments, pass payment metadata via payment gateways, issue refunds, apply credits and payments to settle the balances of invoices or invoice lines, and automate dunning orchestration.
- **[Configure Saved Payment Methods for Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.billing_saved_payment_methods.htm&release=264.0.0&type=5)**  
    Collect one-time or scheduled recurring payments by securely saving the payment methods of your customers, rather than manually entering payment method details each time a payment is processed. Save various payment methods from native or third-party payment gateways, and set a default saved payment method for each account.
- **[Migrate Tokenized Saved Payment Methods](https://help.salesforce.com/s/articleView?id=ind.billing_migrate_saved_payment_methods.htm&release=264.0.0&type=5)**  
    Expand your payment ecosystem by bringing in externally tokenized payment methods into your Salesforce org. Bring in external payment method tokens generated by using buyer-facing portals or the Self-Service Billing portal, and save them as payment methods in your Salesforce org. These externally saved payment methods are immediately available for use in payments batch processing.
- **[Generate Pay Now Links for Business Accounts](https://help.salesforce.com/s/articleView?id=ind.billing_generate_pay_now_payment_links_for_business_accounts.htm&release=264.0.0&type=5)**  
    Collect invoice payments against the correct business account by generating Pay Now links. Your customers pay as a guest with their preferred payment method and can save it for future use.