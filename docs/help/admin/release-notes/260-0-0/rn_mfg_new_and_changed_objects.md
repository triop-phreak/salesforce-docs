---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9134b33e22180cd567b21de7ba73e86ac319fbc0578d8a2754aeea131715534
title: New and Changed Objects for Manufacturing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_mfg_new_and_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_new_and_changed_objects.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2bd43a57a7405318aeae2468fe73af49ffb482b37bf912f6d2dfd4b72750c4e
description: Manufacturing includes these new and changed objects.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New and Changed Objects for Manufacturing

Manufacturing includes these new and changed objects.

## New Objects

Represent information about the status of the inventory reservations.

Use the new Inventory Reservation object.

Represent inventory item reservation information for a specific product and location.

Use the new Inventory Item Reservation object.

Represent an individual transaction that records a change in the state and quantity of a specific product item.

Use the new Product Item Additional Transaction object.

Represent a request for product samples, including customer account details, request date, and status.

Use the new Sample Request object.

Represent sample or custom specification details associated with a sample request, including quantity, price, and cost information.

Use the new Sample Request Item object.

Represent a complete set of product requirements, including associated account and contact information, lifecycle status, and relationships to requirement items and their versions.

Use the new Product Requirement Specification object.

Represent a specific, measurable requirement within a requirement specification, defining delivery expectations and verification criteria for a requested product.

Use the new Product Requirement Specification Item object.

Represent a specific version of a requirement specification, capturing its purpose, scope, constraints, and validation methods at a given point in time.

Use the new Product Requirement Specification Version object.

## Changed Objects

Store the quantity of product items that are allocated but not yet shipped.

Use the new field Quantity Allocated on Product Item.

Store the quantity of product items that are currently available in inventory.

Use the new field Quantity Available on Product Item.

Store the date and time when the quantity status of the product item was last updated.

Use the new field Quantity State Refresh Date on Product Item.