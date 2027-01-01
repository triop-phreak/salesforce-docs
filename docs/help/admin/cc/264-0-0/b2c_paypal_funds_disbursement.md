---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28982bd412453a889afa874f839ff15aa83350149d376477eb63dff8b1c1087c
title: PayPal Funds Disbursement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_paypal_funds_disbursement.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_paypal_funds_disbursement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9849e1582a535c8263f6d4b2d639703f322639b048b3bc4d2c685c33aaaca4f8
description: Salesforce Payments with PayPal implements immediate capture and funds disbursement For example, a B2C Commerce shopper completes a cart checkout and the order is approved. That shopper's payment is immediately captured and dispersed to the merchant.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# PayPal Funds Disbursement

Salesforce Payments with PayPal implements immediate capture and funds disbursement For example, a B2C Commerce shopper completes a cart checkout and the order is approved. That shopper's payment is immediately captured and dispersed to the merchant.

The PayPal immediate capture and disbursement process follows this flow.

1. The shopper completes a cart checkout.
2. The order status is set to Approved.
3. PayPal captures the order.
4. PayPal transfers funds from the buyer's account to the seller's PayPal account.