---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6306945f15209cb9d40ce789a74d067bc7968f4d5d02f22b3f997367264e30d2
title: Using Venmo with PayPal for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_offer_venmo_with_paypal.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_offer_venmo_with_paypal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dca22c9e6593f2e7d0768ac16d71888c0c8d554431c19b89575b8bf2fb2e8871
description: Salesforce Payments supports Venmo as an express and multi-step checkout method. With Venmo, you can offer your shoppers a digital wallet payment option that they link to a credit card, debit card, bank transfer, or Venmo funds bank. Using Venmo on your Salesforce Reference Architecture (SFRA) storefront requires a PayPal integration with Salesforce Payments. This feature applies to B2C Commerce.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Using Venmo with PayPal for B2C Commerce

Salesforce Payments supports Venmo as an express and multi-step checkout method. With Venmo, you can offer your shoppers a digital wallet payment option that they link to a credit card, debit card, bank transfer, or Venmo funds bank. Using Venmo on your Salesforce Reference Architecture (SFRA) storefront requires a PayPal integration with Salesforce Payments. This feature applies to B2C Commerce.

## Venmo Activation

Venmo is available only to US-based merchants and shoppers using US currency. Use Venmo with any payments zone that accepts US-based shoppers and US currency. If the payments zone accepts non-US-based shoppers and non-US currency, Venmo isn't offered as a payment service option to those shoppers.

If PayPal is already active for a payments zone, Venmo is selected by default for your selected PayPal checkout method (express or multi-step). If you don’t want to offer Venmo as a payment option, deselect it in the payments zone’s checkout configuration.

## Buyer Experience

The Venmo buyer experience is different for mobile and desktop shoppers.

Desktop–When a shopper selects Venmo as the payment option, they’re presented with a QR code. The buyer scans the QR code and uses their Venmo app to authorize and complete the payment. The shopper completes the transaction in the Venmo app and returns to the order confirmation page on your storefront.

Mobile–When a shopper selects Venmo as the payment option, the Venmo app opens on their mobile device. The shopper completes the payment in the Venmo app and returns to the order confirmation page on your storefront. Shoppers on mobile devices must use Safari on iOS or Chrome on Android and have the Venmo app installed.