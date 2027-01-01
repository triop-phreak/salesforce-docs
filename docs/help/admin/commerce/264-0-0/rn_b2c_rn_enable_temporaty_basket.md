---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4e8e40b6a02eb22a33758f5453f4e7d0bf7765d72e0c4e4a9d3778e512c4d03
title: Enable Temporary Baskets for Immediate Order Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_enable_temporaty_basket.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_enable_temporaty_basket.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dac644702e1a78168cae274fde225b1d3cc835bcc559535f7d063c4c08db55ef
description: You can now create temporary baskets for immediate order requests in B2C Commerce. For example, a shopper uses a Buy Now option to purchase an item. The temporary basket, which has a limited lifetime of 15 minutes, is populated with all the data required to ready the basket for checkout without affecting the regular shopper basket.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Enable Temporary Baskets for Immediate Order Requests

You can now create temporary baskets for immediate order requests in B2C Commerce. For example, a shopper uses a Buy Now option to purchase an item. The temporary basket, which has a limited lifetime of 15 minutes, is populated with all the data required to ready the basket for checkout without affecting the regular shopper basket.

How: Use the basket script API to enable temporary baskets. The supported basket functions include pricing, promotions, coupons, inventory, shipping methods, order creation, and reopening an order.

The temporary basket differs from a shopper basket in the following ways:

- Basket lifetime is limited compared to shopper baskets
    
    A temporary lifetime of 15 minutes is used for basket retention
- Limit is separate from shopper and agent basket limits. The shopper can have up to 4 temporary baskets
- Available to all shoppers including guests (unlike agent baskets)