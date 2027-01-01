---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0114b22b345ad56d9d1897feac4752b9d02f9ab778b5a06852c2e240954e7250
title: Payment Link Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/pay_now_link_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.pay_now_link_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c010163de23a785ae405ac75bd0533a758c01ba8938da733ef7813da675d4c3d
description: Use the Generate Payment Link flow in Flow Builder to create links for products with predefined amounts or with preselected products. If your org has Salesforce Payments only, then the Predefined Amount Link is the only link type available. If your org has Salesforce Payments and Commerce, then the Predefined Amount Link and With Products Link types are both available. You can also create a custom flow.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Payment Link Types

Use the Generate Payment Link flow in Flow Builder to create links for products with predefined amounts or with preselected products. If your org has Salesforce Payments only, then the Predefined Amount Link is the only link type available. If your org has Salesforce Payments and Commerce, then the Predefined Amount Link and With Products Link types are both available. You can also create a custom flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

These features are common to both payment link types.

- Support for passwordless login.
- During link generation, the default payment method set for the Pay Now store is configured. You can select a different set, but the set must contain payment methods that support the default currency of the Pay Now store. For example, if the default currency is euros, the payment method set must contain payment methods that support euros. To override the default payment method set, pick a payment method set thatʼs associated with the merchant account thatʼs linked to the Pay Now store.
- You can use HTML to format the description that’s shown on the payment page.
- You can use store components to create the payment page that your customer sees.

## Predefined Amount Link

Directs a customer to a branded payment page that shows only the amount owed. You specify the amount when you configure the link. The store component Pay Now: Predefined Amount, available with the Pay page, provides the payment page that your customer sees.

To determine the source of a payment that’s associated with a Predefined Amount link, view the Payment Initiation Source record. This record is created based on information stored in the link record. To view this information, use the [Developer Console](https://help.salesforce.com/s/articleView?id=platform.code_dev_console.htm&language=en_US) and query the link record.

This page is generated using the Predefined Amount Link.

![Pay Now page with amount only](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/paynow_predefined_amnt_page.png)

## With Products Link

Directs a customer to a page that shows a list of preselected products, calculates the tax based on the shipping address on those products, and provides shipping options. After the customer completes the transaction, an order record is created. You can view the order using an integrated order management product, such as Salesforce Order Management. The store component Pay Now: With Products, available with the Checkout page, provides the page that your customer sees. This link maps to the Checkout with Order functionality in the PaymentLink object. The With Products link type requires that you enable person accounts for your org.

To determine the source of a payment that’s associated with a With Products Link, view the Store and Channel values on the Payment Initiation Source record. The Store value is the Pay Now store and the Channel value is Managed Checkout. If the Pay Now store has only one With Products Link, you can use the link to determine the source of the order. If the Pay Now store has multiple With Products Links, you can cross-check the items in the Cart against the Payment Initiation Source record to determine the source of the order. This record is created based on information stored in the link record. To view this information, use the [Developer Console](https://help.salesforce.com/s/articleView?id=platform.code_dev_console.htm&language=en_US) and query the link record.

This page is generated using the With Products Link.

![Payment page listing products](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/paynow_withproducts_page.png)

#### See Also

- [Add a Payment Link to a Salesforce Record](https://help.salesforce.com/s/articleView?id=commerce.pay_now_app_integration.htm&language=en_US)
- [Custom Metadata for Pay Now Payment Links](https://help.salesforce.com/s/articleView?id=commerce.pay_now_custom_metadata_paymentlink.htm&release=264.0.0&type=5 "Add invoice number, order ID, or internal reference as custom metadata when generating a Pay Now payment link for B2B Commerce. This metadata is sent to payment gateways so merchants can use this data to reconcile transactions against their own invoices or internal IDs.")
- [Generate a Pay Now Payment Link](https://help.salesforce.com/s/articleView?id=commerce.pay_now_generate_link.htm&release=264.0.0&type=5 "To create payment links, use the Generate Payment Link flow in Flow Builder. This flow automates payment link generation. You can also customize the flow to pass custom metadata with a payment link. The third-party payment gateway uses this custom data to reconcile transactions and track invoices.")