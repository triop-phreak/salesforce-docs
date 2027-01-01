---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c659f659f454c10cc6eb177079f633a907de60f4d87195b535c2b0d0b3f737b7
title: Buy Now Pay Later with Klarna for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_buy_now_pay_later_with_klarna.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_buy_now_pay_later_with_klarna.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69fa263b064482d3eaf33f37e21dd9bf4a3ccf2f50d42cb43eec71efba3fd500
description: Klarna is available as a Checkout payment method. With Klarna, shoppers can spread the cost of their order over three or four interest-free payments. To review the countries where Klara is available, see the Stripe documentation. This feature is available for B2C Commerce.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Buy Now Pay Later with Klarna for B2C Commerce

Klarna is available as a Checkout payment method. With Klarna, shoppers can spread the cost of their order over three or four interest-free payments. To review the countries where Klara is available, see the Stripe documentation. This feature is available for B2C Commerce.

To activate Klarna for your Salesforce Reference Architecture (SFRA) storefront, see [Activate a Payment Method for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_activate_payment_method.htm&release=264.0.0&type=5 "Activate the payment methods you want to offer shoppers in your Storefront Reference Architecture (SFRA), Composable Storefront, or Storefront Next site. Offer Checkout, Express Checkout, or both.").

When shoppers select Klarna for payment, they’re redirected to Klarna to complete their cart checkout. In the Klarna window, the shopper reviews and agrees to the payment terms. If the shopper chooses to complete the purchase, Klarna authenticates the shopper’s identity and account. The shopper completes the purchase and returns to your site where the transaction details appear.

These merchant categories are prohibited from using Klarna.

- Charities
- Political organizations, parties, or initiatives