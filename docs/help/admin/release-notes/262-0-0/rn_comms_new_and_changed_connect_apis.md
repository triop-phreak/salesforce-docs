---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a7223c6bf6edaa6c2ff2ce36556093daf3001aea5fcbe2ab6aba58b313c55bc
title: New and Changed Connect APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_comms_new_and_changed_connect_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_new_and_changed_connect_apis.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 867d6ebe8581f0d322b1bce6cdee0b739f645c73e576e36a58befb9d285e48d5
description: Use the new and changed resources available with Consumer Sales to address your business requirements.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Connect APIs

Use the new and changed resources available with Consumer Sales to address your business requirements.

Retrieve Products List

Get fields and default images for a list of products.

Make a POST request to the new `/products` resource.

**New request parameters**: Either `skus` or `ids` is required, but not both.

**New response body**: Product Overview Collection

Retrieve Product Details

Get a product.

Make a POST request to the new `/products/productID` resource.

**New request parameter**: Product ID.

**New response body**: Product Detail

Create Order

Create an order from a cart ID.

Make a POST request to the new `/place-order` resource.

**New request parameters**: `cartID`.

**New response body**: Order Response

Create Sales Transaction

Apply a saved configuration context to a cart item.

Make a POST request to the new`/apply-configuration` resource.

**New request parameters**`activeCartOrId, webstoreId`.

**New response body**: Product Configuration Response

Manage Product Configuration

Retrieve and update a product’s configuration from a configurator.

Make a POST request to the new`/configure` resource.

**New request parameters**`context​ResponseType`.

**New response body**: Configuration Details