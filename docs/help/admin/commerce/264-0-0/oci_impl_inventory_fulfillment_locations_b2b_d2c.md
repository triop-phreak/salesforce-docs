---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5e4dc1bd75b6ab1672d7a5003d23818f61ff305aa9ad6bb895de8c12885cfa5
title: Fulfillment Locations in Omnichannel Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/oci_impl_inventory_fulfillment_locations_b2b_d2c.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.oci_impl_inventory_fulfillment_locations_b2b_d2c.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30b32fd33caee9439ea668e7d59ee286f1524de32b91455af6122a68b811740b
description: "Omnichannel Inventory uses three objects to represent the facilities that fulfill orders: Location, Location Group, and Location Group Assignment. The complete set of locations, groups, and assignments is called a location graph. When using D2C Commerce, your location graph is limited to one location and one location group."
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Fulfillment Locations in Omnichannel Inventory

Omnichannel Inventory uses three objects to represent the facilities that fulfill orders: Location, Location Group, and Location Group Assignment. The complete set of locations, groups, and assignments is called a location graph. When using D2C Commerce, your location graph is limited to one location and one location group.

## Location

Tracks inventory availability for a location, such as a warehouse or retail store.

## Location Group

Aggregates inventory availability for a group of related locations, such as within a defined geographic area or belonging to a common brand or store. When a shopper orders through a sales channel associated with a location group, the order can be fulfilled from any location or set of locations in that group. In B2B and D2C Commerce, you can associate a location group with a site or store by using the corresponding inventory list.

## Location Group Assignment

The relationship between a location and a location group. A location group has one assignment for each of its locations, and a location has one assignment for each location group that it belongs to.