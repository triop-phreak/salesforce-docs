---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b490ee0c280a15bec94f0f6003a72b0dc92c14eec03cbe5b5923c8e65062bed
title: The Inventory Lifecycle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/oci_impl_inventory_lifecycle.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.oci_impl_inventory_lifecycle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a57de2b958e4774e7386094b0e5c6a6c8a9ec595130b1be0776a5fd99ec1ff7
description: This example illustrates the process of setting up and maintaining a system using Omnichannel Inventory with Salesforce Order Management and B2C Commerce.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# The Inventory Lifecycle

This example illustrates the process of setting up and maintaining a system using Omnichannel Inventory with Salesforce Order Management and B2C Commerce.

1. Create the location graph in Omnichannel Inventory.
2. Seed Omnichannel Inventory with initial availability data from an external inventory management system such as a WMS or ERP.
3. Create the products and locations in the B2C Commerce storefront.
4. Configure and enable the integration of Order Management with the storefront.
5. Configure and enable the integration of Omnichannel Inventory with the storefront, including inventory lists based on the location graph and the inventory availability data feed.
6. As shoppers place orders in the storefront, it sends order data to Order Management.
7. Order Management communicates with Omnichannel Inventory to identify product availability and route reservations to fulfillment locations.
8. As locations fulfill orders, Order Management communicates with Omnichannel Inventory to adjust the corresponding reservations and inventory levels in the Omnichannel Inventory service.
9. The external inventory management system sends regular physical stock level updates to Omnichannel Inventory, which then sends updated availability data to the storefront.