---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 194b67223aee67d094f146431cdd4d3793edf60fb3fb4c8a517533243229dca7
title: New and Changed Connect APIs in Energy & Utilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_energy_new_changed_connect_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_energy_new_changed_connect_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6dd02fb90ae2e894e061da43e52cd70d19594d86dfdec32e288d23914293114e
description: Use the new and changed resources available with Energy & Utilities to address your business requirements.
products:
  - Cross Cloud
release: "264"
---
# New and Changed Connect APIs in Energy & Utilities

Use the new and changed resources available with Energy & Utilities to address your business requirements.

Retrieve a list of fully-priced tariff products for a given product category, including pricing, attributes, and child component pricing for each product

Make a POST request to the new `/connect/eu-sales/fully-priced-products` resource.

New request body: Fully Priced Product Input

New response body: Fully Priced Product Details

Retrieve a fully-priced product hierarchy for a given product, including pricing, attributes, and child component pricing

Make a POST request to the new `/connect/eu-sales/product-pricing-details` resource.

New request body: Product Pricing Details Input

New response body: Product Pricing Details

Get the details of a promotion and update a promotion record

Make a GET request to the new `/global-promotions-management` resource.

Request parameter: `promotionId`

Get eligible promotions and their associated rewards for a cart and its line items

Make a GET request to the new `/global-promotions-management` resource.

Get eligible promotions for line items within a quote or an order

Make a PUT request to the new `/get-eligible-promotions` resource.

Request parameter: `salesTransactionId`

Response body: Get Eligible Promotions

Get tariff comparison configuration metadata, including attributes, catalogs, and consumption parameters

Make a GET request to the new `/connect/eu-sales/tariff-configs` resource.

#### See Also

- [Developer Guide: _E&U Cloud Resources_](https://developer.salesforce.com/docs/atlas.en-us.eu_developer_guide.meta/eu_developer_guide/connect_resources_eu_resources.htm)