---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c2e65937e8c18a3df080e1791326df27866ee476383733b499089d57f47a56e
title: Payments and Refunds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_billing_payments_refunds.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_payments_refunds.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 680c090d6f5cee312866c37fb480a16b2f93d89c4e47f9fccc3efdb8a19dec80
description: Get consolidated invoicing for multiple invoices, and issue refunds automatically for cancellations or negative amendments. Pass Level 2 and 3 data to payment gateways through Apex adapters. Generate one-click payment links against your invoices to give your buyers a seamless payment experience.
products:
  - Cross Cloud
release: "262"
---
# Payments and Refunds

Get consolidated invoicing for multiple invoices, and issue refunds automatically for cancellations or negative amendments. Pass Level 2 and 3 data to payment gateways through Apex adapters. Generate one-click payment links against your invoices to give your buyers a seamless payment experience.

- **[Group Invoices of an Account into a Single Payment Request](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_consolidate_payments.htm&release=262.0.0&type=5)**  
    Combine multiple invoices of an account into a single payment request. The invoices are grouped based on currency, saved payment method, and due date window. When you generate invoices, Billing automatically generates a single payment schedule and payment schedule item for the invoices. This enhancement helps your customers save transaction fees by making a single payment request for multiple invoices.
- **[Initiate Automated Refunds on Negative and Canceled Invoices](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_refunds_orchestration.htm&release=262.0.0&type=5)**  
    Your customers can now automatically initiate refunds on transactions that are canceled or have negative amendments. Billing calculates the correct refund amount based on the original invoice, and the amendment or cancellation invoice, and then settles the original invoice with a credit memo.
- **[Send Level 2 and Level 3 Data for Payments Made Through Apex Adapters](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_send_l2_l3_data.htm&release=262.0.0&type=5)**  
    You can now include Level 2 and Level 3 enhanced data in your payment requests to payment gateways. This feature enables Billing to pass detailed transaction information, such as line items, shipping details, and tax metadata, directly to payment gateways through Apex adapters. When the payments batch engine runs, it automatically includes the enhanced metadata in the payment gateway logs. By providing this granular data, your business can qualify for lower interchange fees for transactions.
- **[Generate Pay Now Links and Associate Payments with Business Accounts](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_generate_pay_now_payment_links_and_associate_payments_with_business_accounts.htm&release=262.0.0&type=5)**  
    Associate invoice payments with the correct business account by generating Pay Now links. The payment and any saved payment methods are automatically associated with the correct business account in Billing. When customers pay as a guest by using a new payment method, they can save it for future use.
- **[Expand Your Payment Options via the Billing Portal](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_save_more_payment_methods_in_the_billing_portal.htm&release=262.0.0&type=5)**  
    Customers can now save and process payments with additional set of payment methods. In addition to credit cards and Automated Clearing House (ACH), the Billing portal now supports digital wallets, such as Apple Pay and Google Pay, and bank debit methods, such as SEPA Debit and BACS Debit. It also supports buy now, pay later options including Klarna and Afterpay. These methods are available through Stripe and Adyen payment gateways. Customers can pay invoices and save a payment method for future use to streamline repeat payments.