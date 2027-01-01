---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d00b339fd7de749890637843f12ae735d3e500d23710e367145df0a1132f98a8
title: New and Changed Objects for Inventory Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_aslm_inventory_management_new_and_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_aslm_inventory_management_new_and_changed_objects.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9bdf7ddb00251f3f58ed45f9a44a8aff4aad0d58fe7ee02a8cbbadd69d73e3f
description: Do more with the new and updated objects for Inventory Management.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New and Changed Objects for Inventory Management

Do more with the new and updated objects for Inventory Management.

## Changed Objects

Store the quantity of product items that are allocated but not yet shipped.

Use the new field Quantity Allocated on Product Item.

Store the quantity of product items that are currently available in inventory.

Use the new field Quantity Available on Product Item.

Store the date and time when the quantity status of the product item was last updated.

Use the new field Quantity State Refresh Date on Product Item.

## New Objects

**Represent the production batch details for a product campaign definition item.**

Use the new Inventory Reservation object.

**Represent inventory item reservation information for a specific product and location.**

Use the new Inventory Item Reservation object.

**Represent an individual transaction that records a change in the state and quantity of a specific product item.**

Use the new Product Item Additional Transaction object.