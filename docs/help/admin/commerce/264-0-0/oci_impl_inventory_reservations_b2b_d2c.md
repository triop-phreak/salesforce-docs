---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99576f55c4864a6f9761e2206ae8bed3f7dfc3eea2435d82cfe98b220a826ad5
title: Omnichannel Inventory Reservations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/oci_impl_inventory_reservations_b2b_d2c.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.oci_impl_inventory_reservations_b2b_d2c.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5eb6ccef47befa630329b6eb59a1399363abf1bb05e7483a9a7450ebc3c6b010
description: When a customer places an order, the system reserves inventory to fulfill the order and a reservation is created. When a reservation is assigned to a location group, you can implement business rules to transfer it to a specific location for fulfillment.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Omnichannel Inventory Reservations

When a customer places an order, the system reserves inventory to fulfill the order and a reservation is created. When a reservation is assigned to a location group, you can implement business rules to transfer it to a specific location for fulfillment.

For example, when a shopper places an online order for several products the system creates reservations for the ordered products at the location group containing the online store’s fulfillment locations. Business rules calculate the most efficient set of locations in the group that can fulfill all the reservations from the order. The system then transfers the reservations to the individual locations and each location fulfills its reservations.