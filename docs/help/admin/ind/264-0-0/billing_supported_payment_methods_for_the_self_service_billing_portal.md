---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49d7ff3f52794126215df9877c4f149838e4fabb19cffe9e2d2c43073f9ade21
title: Supported Payment Methods for the Self-Service Billing Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_supported_payment_methods_for_the_self_service_billing_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_supported_payment_methods_for_the_self_service_billing_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f137dcfcf044a130b8d7fb686360248e33a3ea4e7b14b258f8e5dcdf6d8fdea8
description: Give your customers more flexibility to pay invoices by configuring additional payment methods, including digital wallets, bank debit methods, and buy now, pay later options, in the Self-Service Billing Portal.
products:
  - Revenue Cloud
release: "264"
---
# Supported Payment Methods for the Self-Service Billing Portal

Give your customers more flexibility to pay invoices by configuring additional payment methods, including digital wallets, bank debit methods, and buy now, pay later options, in the Self-Service Billing Portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

The payment methods available to your customers depend on the payment gateway that you configure. To configure payment methods, see [Set Up Native Payment Gateways by Using Salesforce Payments](https://help.salesforce.com/s/articleView?id=ind.billing_setup_payments_merchant_accounts.htm&language=en_US) and [Pay Invoices with the Self-Service Billing Portal](https://help.salesforce.com/s/articleView?id=ind.billing_self_service_portal_pay_invoices.htm&language=en_US).

## Stripe

If you configure Stripe as your payment gateway, your customers can pay by using these payment methods.

- ACH Debit
- Affirm
- Afterpay/Clearpay
- Amazon Pay
- Apple Pay
- BACS Debit
- BECS Debit
- Bancontact
- Canadian PAD
- Credit Cards
- EPS
- Google Pay
- iDEAL
- Klarna
- Link By Stripe
- New Zealand BECS Debit
- SEPA Debit

## Adyen

If you configure Adyen as your payment gateway, your customers can pay by using these payment methods.

- ACH Debit
- Afterpay/Clearpay
- Affirm
- Apple Pay
- Bancontact
- Canadian PAD
- Credit Cards
- EPS
- Google Pay
- iDEAL
- Klarna
- SEPA Debit

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Payment method availability depends on your invoice currency and merchant account region. For a complete list of supported payment methods and constraints, see the [Stripe Payment Methods documentation](https://docs.stripe.com/payments/payment-methods/payment-method-support) and [Adyen Payment Methods documentation](https://docs.adyen.com/payment-methods/).