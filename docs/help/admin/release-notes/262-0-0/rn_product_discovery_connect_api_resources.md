---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b13d95dd927e287201ee417e18ddbd1f5a68e10e5267645c327dc0e04cd8df26
title: New and Changed Connect REST APIs in Product Discovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_product_discovery_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_product_discovery_connect_api_resources.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43893b99f280c4c433a5dc69cb45584523d1731bb491ba081823d56a55110afe
description: Make sure that every transaction is accurate by running configuration rules that identify issues and provide rule messages in the API response. This immediate feedback helps you understand constraints during the discovery phase and avoid issues during the transaction processing. You can also use rule-based recommendations to guide buyers toward the appropriate products for their specific needs.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Connect REST APIs in Product Discovery

Make sure that every transaction is accurate by running configuration rules that identify issues and provide rule messages in the API response. This immediate feedback helps you understand constraints during the discovery phase and avoid issues during the transaction processing. You can also use rule-based recommendations to guide buyers toward the appropriate products for their specific needs.

## New Connect REST API Resources

Define constraint rules to disable products and display rule messages

Make a POST request to the `/revenue/product-configurator/rules/actions/execute` resource.

New request body: Configuration Rule Input

New response body: Configuration Rule Response

Discover and add recommended products based on your underlying business rules

Make a POST request to the `/revenue/product-discovery/products/recommendations` resource.

New request body: Product Recommendation Input

New response body: Product Recommendations

## Changed Connect REST API Request Bodies

Trigger configuration rules automatically during product search, guided selections, or listing of products. Identify rule violations before a product is even added to a quote.

Product List Input, Guided Selection Input, and Products Search Input

These request bodies have these new properties.

- `executeConfigurationRules`—Indicates whether to run configuration rules.
- `transactionContextId`—ID of the transaction context to run the configuration rules for.
- `transactionId`—ID of the transaction to run the configuration rules for.

#### See Also

- [_Revenue Cloud Developer Guide_: Product Discovery Business APIs](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/product_discovery_business_apis.htm)