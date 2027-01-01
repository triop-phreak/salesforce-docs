---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d502eb0d0b368c96f53e20d8349fb76fb425604ac983beead5199f2672d24af
title: Payments and Refunds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_billing_payments_refunds.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_payments_refunds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 926c0a64f591f17899db9c80682d72394683dc87e76cfe4a37c01b35c91b160c
description: Pass Level 2 and Level 3 payment data via Stripe and Adyen. Support flexible customer payment options through saved digital wallets and regional payment methods. Add Billing Self-Service components on LWR and Aura Experience Cloud sites, refund available credit balances back to the account, automatically reconcile payment advice records with bank statements, and undo refund line applications.
products:
  - Cross Cloud
release: "264"
---
# Payments and Refunds

Pass Level 2 and Level 3 payment data via Stripe and Adyen. Support flexible customer payment options through saved digital wallets and regional payment methods. Add Billing Self-Service components on LWR and Aura Experience Cloud sites, refund available credit balances back to the account, automatically reconcile payment advice records with bank statements, and undo refund line applications.

- **[Send Level 2 and Level 3 Payment Data Through a Native Payment Gateway](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_send_l2_l3_data_native.htm&release=264.0.0&type=5)**  
    Pass Level 2 and Level 3 enhanced transaction data in your payment requests to Stripe and Adyen native payment gateways. The payment batch run automatically includes the enhanced metadata in the payment gateway logs.
- **[Save Digital Wallets for Future Invoice Payments](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_save_digital_wallets.htm&release=264.0.0&type=5)**  
    When you add digital wallets to a payment method set, customers can save options like Apple Pay and Google Pay in the Self-Service Billing Portal. They can then reuse those payment methods for future invoices or set them as their default. Saved digital wallets appear in their saved payment methods.
- **[Accept Regional Payment Methods in the Self-Service Billing Portal Through Native Gateways](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_regional_payment_methods.htm&release=264.0.0&type=5)**  
    Your customers can pay invoices by using regional payment methods from the Self-Service Billing Portal. Supported methods include Bancontact, Klarna, Affirm, Canadian Pre-Authorized Debit, and New Zealand BECS through Stripe and Adyen. These payment options expand coverage across different regions and payment preferences.
- **[Add Billing Self-Service Components in LWR Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_self_service_components_lwr.htm&release=264.0.0&type=5)**  
    Add billing capabilities to any Experience Cloud site built on Lightning Web Runtime (LWR) templates. The Posted Invoices, Invoice Line Viewer, Self-Service Payment Sheet, Self-Service Payment Confirmation, and Manage Saved Payment Methods components now appear in the Experience Cloud palette. Customers can view invoices, pay outstanding balances, save payment methods for future use, and manage saved payment methods from your branded site. Customize the page layout and component placement to match your site design. Add these components to existing LWR sites or build your own sites.
- **[Manage Saved Payment Methods in Aura Experience Sites](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_saved_payment_method_aura_component.htm&release=264.0.0&type=5)**  
    Add the Saved Payment Methods for Aura component to any Experience Cloud site built by using Aura templates. Your customers can add, view, delete, or set a saved payment method as the default for their account on the site for faster and frictionless payments.
- **[Refund Available Credit Balances to Customer Accounts](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_issue_credits_as_refunds.htm&release=264.0.0&type=5)**  
    Your accounts receivable or collections team can now issue refunds for credit balances available on an account. Billing automatically reduces the outstanding credit balance when a refund is issued. Previously, you could only issue referenced refunds against payments, but with this enhancement, you can issue an available credit balance as a refund to a customer’s preferred payment method. You can issue refunds against credit memos or credit memo lines.
- **[Reconcile Payment Advice and Bank Data with Lockbox Processing](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_lockbox_reconciliation.htm&release=264.0.0&type=5)**  
    Accelerate cash collection by automating payment reconciliation between payment advice records and bank statements. Billing uses Document AI to extract payment data from payment advice documents, checks, emails, or other payment advice records and automatically matches the payment data against available bank statements. Your accounts receivable team can then review all matched and unmatched transactions in the reconciled payment records.
- **[Undo Refund Line Applications with Unapply Support](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_unapply_refund_line.htm&release=264.0.0&type=5)**  
    Correct a refund application without starting over. Unapply a refund line payment to reduce the refund balance automatically and update the total unapplied amount on the refund. The original refund line payment shows that it has been unapplied.