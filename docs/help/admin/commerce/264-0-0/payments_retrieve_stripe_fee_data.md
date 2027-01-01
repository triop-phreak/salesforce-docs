---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a0ce41cc6113781f7e76545a63bac7f285cd9dc479dfb831983e5c3c3bbd6ca
title: Retrieve Payment Fee Data from Stripe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_retrieve_stripe_fee_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_retrieve_stripe_fee_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a941f83a89646a1693cbd552fa4ff6b5b017147378053fc039791aa5366f6a88
description: You can get payment fee data from the Stripe dashboard, or programmatically by using the Stripe API.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Retrieve Payment Fee Data from Stripe

You can get payment fee data from the Stripe dashboard, or programmatically by using the Stripe API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. To get fee data programmatically, contact Salesforce Customer Support and ask them to enable the Stripe API for your Salesforce Payments merchant account. It’s disabled by default. Have your account ID of all your Stripe account numbers available.
    
    Alternatively, you can use the Stripe dashboard.
2. To access blended rate fees, use one of these options.
    - On the Stripe dashboard, review each payment.
    - On the Stripe dashboard, select **Reports** | **Payout reconciliation**. This report shows the payouts you receive and their related payments and other transactions.
    - Using the [Stripe API](https://docs.stripe.com/api/balance_transactions), query the Balance Transaction object for records of type `stripe_fee`.
3. To access IC+ fee data, go to the Stripe dashboard, and select **Reports**. Choose from one of these reports.
    
    - Payment fees for a specified transaction level
    - Payout reconciliation
    - Network fees
    
    Alternatively, generate a transaction-level report by using the Stripe API. Log in to Stripe as an IC+ user, access the Report Run object and create a [card\_payments\_fees.transaction\_level.1 report](https://docs.stripe.com/reports/report-types/payment-fees#schema-card-payments-fees-transaction-level-1), which you can then parse to extract the relevant information. For more information about payment fee reports, see [Understanding IC+ Fees](https://support.stripe.com/questions/understanding-ic-fees), and the Stripe [Reports API](https://docs.stripe.com/reports/api).