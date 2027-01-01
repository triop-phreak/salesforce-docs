---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4827f43f0e0b9ef5c00f0e2b01026d9227c89dd10f217255f8522ac2ea17dc67
title: Salesforce Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_payments.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_payments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 094da7e271a0f2d59f4460cfb1d6beb0bcc5839f3fd12c8f7ec058067a298acd
description: Offer your B2B buyers more payment options with new methods across Stripe and Adyen integrations. Reduce payment friction and support more international customers at checkout.
products:
  - Cross Cloud
release: "264"
---
# Salesforce Payments

Offer your B2B buyers more payment options with new methods across Stripe and Adyen integrations. Reduce payment friction and support more international customers at checkout.

- **[Pass Custom Gateway Metadata in a Pay Now Payment Flow](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_payments_custom_metadata.htm&release=264.0.0&type=5)**  
    Merchants can now add their own metadata to a payment link and match transactions to their invoices, order numbers, or internal IDs. The Custom Metadata field on the Payment Link object passes details, such as an invoice ID, to your payment gateway. Merchants can then later reconcile these details against the accounting system.
- **[Add Amazon Pay as a Saved Payment Method](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_payments_spm_amzpay.htm&release=264.0.0&type=5)**  
    In addition to Apple Pay and Google Pay, B2B buyers can now save Amazon Pay as a payment method. Amazon Pay is available through Stripe payment gateways.
- **[Offer More Stripe and Adyen Payment Methods at Checkout](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_payments_morecheckoutoptions.htm&release=264.0.0&type=5)**  
    Add popular global debit and installment methods to your B2B Commerce stores to reduce payment friction for your international customers. Stripe integrations now support direct debit from Canadian Automated Clearing House (ACH) and Pre-Authorized Debit (PAD), and New Zealand Bulk Electronic Clearing System (BECS). Adyen integrations support Affirm, Klarna, and Bancontact.
- **[Track Payment Balances and Application Status](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_payments_fieldsvisible.htm&release=264.0.0&type=5)**  
    Give payment administrators more visibility into payment activity by adding the Balance, Total Applied, and Total Unapplied columns to the Payments view. Review outstanding balances and see how much of each payment has been applied.