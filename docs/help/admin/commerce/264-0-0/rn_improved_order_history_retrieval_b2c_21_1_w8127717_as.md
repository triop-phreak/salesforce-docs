---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d47fc416b2f847ce5a2e284b4a42a9725312baa00f2ccb4a5af5f68ac8ded96
title: Improved Order History Retrieval
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_improved_order_history_retrieval_b2c_21_1_w8127717_as.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_improved_order_history_retrieval_b2c_21_1_w8127717_as.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0039ed8b681ac34619fec3b9d9e0dd0243f5be108036a7b3e0b4cd1d44d12159
description: Use the new dw.customer.OrderHistory#getOrders() methods in your storefront to retrieve the order history for the shopper currently in session. If existing code uses dw.order.OrderMgr methods to retrieve a shopper’s order history, refactor it to use the new methods. For usage details, see the Script API documentation in the Infocenter.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Improved Order History Retrieval

Use the new `dw.customer.OrderHistory#getOrders()` methods in your storefront to retrieve the order history for the shopper currently in session. If existing code uses `dw.order.OrderMgr` methods to retrieve a shopper’s order history, refactor it to use the new methods. For usage details, see the Script API documentation in the Infocenter.

Why:`dw.order.OrderMgr` require the customer number as input and, if not implemented correctly, can return incorrect results. The new methods don’t require the customer number, and they return more accurate results.