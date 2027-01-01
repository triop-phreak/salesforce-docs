---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64efba684bce1d9fb37b65d4d4ce93248f2c9cb3d65a3a86f18f0743317ae9d0
title: Buy X and Y Get Z Promotion in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_buy_x_and_y_get_z.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_buy_x_and_y_get_z.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 526e97b74fbfbcf97333cb97cf9d61a8828f956b3e84e4963a028a00f243deb5
description: A Buy X and Y Get Z product promotion awards a shopper a free product if their cart contains more than one different qualifying product.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Buy X and Y Get Z Promotion in B2C Commerce

A Buy X and Y Get Z product promotion awards a shopper a free product if their cart contains more than one different qualifying product.

With this promotion type, the same item can't be both qualifying and discounted and can't count multiple times towards the qualifying condition.

For example: buy 1 red item and 1 pair of shoes to get a free widget. If the shopper buys a pair of red shoes, they don't get a free widget even though they bought a product that satisfies the two qualifying groups. A pair of shoes is one product (SKU). The customer must buy two products to qualify, but only a portion of the discounted product combination must be present.

This promotion always uses the most expensive products as the qualifying products.