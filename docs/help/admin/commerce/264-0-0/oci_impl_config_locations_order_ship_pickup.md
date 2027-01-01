---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a47c1756ac999df2ce8ede868b7694cf0add15e847de6fc2c0a6d67ccfc95640
title: Configuring Locations for Order Shipping and Pickup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/oci_impl_config_locations_order_ship_pickup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.oci_impl_config_locations_order_ship_pickup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a0e24378cffa438916c956061e842095af405d411c65856a71fa6813b0e7b41
description: You can configure a fulfillment location to ship order products or provide Buy Online, Pick Up In Store (BOPIS) service.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Configuring Locations for Order Shipping and Pickup

You can configure a fulfillment location to ship order products or provide Buy Online, Pick Up In Store (BOPIS) service.

## Shipping Only

In Salesforce, assign the location to a location group associated with a storefront. When a shopper places an order on that storefront, create inventory reservations at the location group. Then route the reservations to individual locations for fulfillment according to business rules.

When using B2C Commerce, create a site inventory list that represents the storefront, and then map it to the location group.

## BOPIS Only

When a shopper places a BOPIS order, reserve inventory at the location. When using B2C Commerce, create a site inventory list containing products available for BOPIS orders at that location, and then map it to the location. When a shopper places a BOPIS order, use that inventory list instead of the inventory list associated with a location group for shipping fulfillment. To restrict a location to only BOPIS orders, don’t add it to any location groups.

## Shipping and BOPIS

In Salesforce, assign the location to a location group associated with a storefront. For order items to be shipped, reserve inventory at the location group. For BOPIS items, reserve inventory at the location.

When using B2C Commerce, create a store inventory list containing BOPIS-eligible products for each location that can fulfill shipping and BOPIS orders. Map the location group to the inventory list that represents the storefront, and then map each location to the corresponding inventory list containing products available for BOPIS.