---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b998f129aea65798a0ced77afc80a4be812c0937892949d8b2e9694bc82ffd1
title: Changed Connect REST APIs in Salesforce Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_salesforce_pricing_changed_connect_rest_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_salesforce_pricing_changed_connect_rest_apis.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0dc9696816c0d13ca53a2d844bc48b41403263b447bbfbcada0324889f8327d2
description: Sync pricing data for a pricing recipe and view the currency code used during pricing execution in API log records.
products:
  - Cross Cloud
release: "262"
---
# Changed Connect REST APIs in Salesforce Pricing

Sync pricing data for a pricing recipe and view the currency code used during pricing execution in API log records.

## Changed Connect REST API Resource

Sync pricing data for a selected pricing recipe

Make a GET request to the existing `/connect/core-pricing/sync/syncData` resource.

New request parameter: pricingRecipeId

## Changed Connect REST API Response Body

Pricing Execution Waterfall Response

This response body has this new property.

- `currencyCode`—Contains the currency code that’s stored in each API log record for the pricing execution.