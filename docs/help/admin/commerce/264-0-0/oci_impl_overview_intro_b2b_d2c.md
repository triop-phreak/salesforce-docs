---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78f31e336a741373fbd37c520dff919943a911a289ea03b6cecced4b01afa20a
title: Omnichannel Inventory Basics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/oci_impl_overview_intro_b2b_d2c.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.oci_impl_overview_intro_b2b_d2c.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d0496cb1b0509394804979f31d64b0174bfd5fec3ab5efa7995ba1bfc5e132f
description: To help you plan your implementation, familiarize yourself with Omnichannel Inventory concepts.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Omnichannel Inventory Basics

To help you plan your implementation, familiarize yourself with Omnichannel Inventory concepts.

- **[How Omnichannel Inventory Works](https://help.salesforce.com/s/articleView?id=commerce.oci_impl_how_oci_works_b2b_d2c.htm&release=264.0.0&type=5)**  
    Review the typical flow when using Omnichannel Inventory with Salesforce Order Management and B2B Commerce and D2C Commerce.
- **[Fulfillment Locations in Omnichannel Inventory](https://help.salesforce.com/s/articleView?id=commerce.oci_impl_inventory_fulfillment_locations_b2b_d2c.htm&release=264.0.0&type=5)**  
    Omnichannel Inventory uses three objects to represent the facilities that fulfill orders: Location, Location Group, and Location Group Assignment. The complete set of locations, groups, and assignments is called a location graph. When using D2C Commerce, your location graph is limited to one location and one location group.
- **[Omnichannel Inventory Reservations](https://help.salesforce.com/s/articleView?id=commerce.oci_impl_inventory_reservations_b2b_d2c.htm&release=264.0.0&type=5)**  
    When a customer places an order, the system reserves inventory to fulfill the order and a reservation is created. When a reservation is assigned to a location group, you can implement business rules to transfer it to a specific location for fulfillment.
- **[Configuring Locations for Order Shipping](https://help.salesforce.com/s/articleView?id=commerce.oci_impl_config_locations_order_shipping_b2b_d2c.htm&release=264.0.0&type=5)**  
    You can configure a fulfillment location to ship ordered products.