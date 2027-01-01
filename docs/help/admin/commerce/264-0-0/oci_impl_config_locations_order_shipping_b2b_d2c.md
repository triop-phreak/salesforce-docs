---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74cb7fece4749ca29cfcaec2767fdb97973e94725736048c70d44d94dd2d911f
title: Configuring Locations for Order Shipping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/oci_impl_config_locations_order_shipping_b2b_d2c.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.oci_impl_config_locations_order_shipping_b2b_d2c.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e4c7b8387a09788cf78091c437670288f72813f552b86cfc8333fe5900e7b78
description: You can configure a fulfillment location to ship ordered products.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Configuring Locations for Order Shipping

You can configure a fulfillment location to ship ordered products.

For example, assign the location to a location group associated with a store. When a shopper places an order on that store, inventory reservations are created at the location group. Then, according to business rules, the reservations are routed to individual locations for fulfillment.

When using B2B and D2C Commerce, create a site inventory list that represents the store, and then map it to the location group.