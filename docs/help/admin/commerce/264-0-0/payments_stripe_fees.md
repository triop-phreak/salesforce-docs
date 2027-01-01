---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23374f69a8dc309b886cdbf31e2cca3bbbbc713f8260adf660118627950a537a
title: Stripe Payment Fee Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_stripe_fees.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_stripe_fees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df37a7a3985aca5abb554f93ded792be346551d0a2e2221e703f9d401b66109a
description: To view transaction costs and allow for better payment reporting, access payment fee data from Stripe and bring it into Salesforce or other enterprise systems, such as an ERP or accounting system. You can retrieve fee information for either of the two Salesforce Payments pricing models, blended rate and interchange plus (IC+). Fees are charged differently for each. If you don’t know what pricing model you're on, contact your Salesforce account executive or review your Salesforce contract.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Stripe Payment Fee Data

To view transaction costs and allow for better payment reporting, access payment fee data from Stripe and bring it into Salesforce or other enterprise systems, such as an ERP or accounting system. You can retrieve fee information for either of the two Salesforce Payments pricing models, blended rate and interchange plus (IC+). Fees are charged differently for each. If you don’t know what pricing model you're on, contact your Salesforce account executive or review your Salesforce contract.

For the blended rate pricing model, fees are computed instantly and deducted from the payout. Fees are the same for all card transactions.

For the IC+ pricing, the card networks charge you network fees for each transaction, plus a separate, negotiated Salesforce markup. Network fees are passed on from the card networks, and vary by transaction, so they're not defined in advance, and they're not available on the Stripe dashboard when the transaction is processed. These fees filter in over time, as much as 72 hours later, so the fee amount for each payment and for the Balance Transaction object is always zero.

Only Stripe merchant accounts in production are configured in IC+ mode. Merchant accounts created in sandbox orgs or other non-production environments always operate in blended rate mode. To convert an account to IC+ mode for testing, contact Salesforce Customer Support.

- **[Retrieve Payment Fee Data from Stripe](https://help.salesforce.com/s/articleView?id=commerce.payments_retrieve_stripe_fee_data.htm&release=264.0.0&type=5)**  
    You can get payment fee data from the Stripe dashboard, or programmatically by using the Stripe API.