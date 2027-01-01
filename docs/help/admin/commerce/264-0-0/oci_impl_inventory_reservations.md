---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b199de82ce8ea832a4f1712a3b2bc5ac156947a4bdb4762447e6599597df755e
title: Inventory Reservations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/oci_impl_inventory_reservations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.oci_impl_inventory_reservations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa2266620579f5254a860cbfdf4149f918d917679ddc2fbee10b6ef7e48154aa
description: When an order is placed, the system reserves inventory to fulfill that order. A reserved quantity of a specific product at a location or location group is called a reservation. When a reservation is assigned to a location group, you can implement business rules to transfer it to a specific location for fulfillment.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Inventory Reservations

When an order is placed, the system reserves inventory to fulfill that order. A reserved quantity of a specific product at a location or location group is called a reservation. When a reservation is assigned to a location group, you can implement business rules to transfer it to a specific location for fulfillment.

For example, when a shopper places an online order for several products the system creates reservations for the ordered products at the location group containing the online store’s fulfillment locations. Business rules calculate the most efficient set of locations in the group that can fulfill all the reservations from the order. The system then transfers the reservations to the individual locations and each location fulfills its reservations.