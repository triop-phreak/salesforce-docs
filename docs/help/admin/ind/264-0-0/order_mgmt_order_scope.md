---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 329e6a778f1a96ca3afff0194892d9d62393639b79c710db7f1e6505d14674a8
title: Order Scope
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_order_scope.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_order_scope.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd3f330212e745270cc84f54ec424a0ee17c6fc8bf509c88c2fe5dc41528ae32
description: Setting the technical product scope to Order creates a single instance of the technical product (Fulfillment Request Line) per order. But, unlike the Account scope, for every subsequent order that requests the same bundle, one inventory item fulfillment request per technical product is created.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Order Scope

Setting the technical product scope to Order creates a single instance of the technical product (Fulfillment Request Line) per order. But, unlike the Account scope, for every subsequent order that requests the same bundle, one inventory item fulfillment request per technical product is created.

For example, consider a scenario where one order contains a "shipping service" as the technical product (you want everything in the bundle order shipped together). But you also want each subsequent order to have its own shipping service for the technical product (you don't want to use the same shipping service). In this scenario, you'd give the shipping service the Order scope to ensure each subsequent order has one shipping service fulfillment request for each technical product.

![Two charts showing how several commercial products decompose to a single technical product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_order_scope_eg.png)

Another scenario where you could use the Order scope is for order notifications. Regardless of how many items the order contains, you want just one notification to occur when the order is complete. And you want any other orders to have their own notification too. The Order scope is perfect for this type of scenario.

Note that with the Order scope, multiple assets will be linked to the same inventory item:

- If one of the assets is disconnected or suspended, the inventory item will still remain Active because there are other active assets referring to it.
- The inventory item will only be disconnected when the last asset referring to it is disconnected.