---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5701a06c7a0ee5b9a9a2a0bf9b08f7159db385e789134aacbdaadd66701a01f4
title: Product API Configuration Options
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/requests/product-api-configuration-options.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/product-api-configuration-options.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c53df2694447dea0236a0f74bf0fae2ead47ce87beccaf70aadabd59a315aa0b
products:
  - Industry Solutions
---
# Product API Configuration Options

Configuration options for product API behavior and feature flags, such as list and search.

## JSON example

```json
{
  "filterByAssortment": true,
  "includeCategoryHierarchies": true
}
```

## Properties

| Name                         | Type    | Description                                                                                                                                                                                                                     | Required or Optional | Available Version |
| ---------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `filterByAssortment`         | Boolean | When true, resolves assortment IDs and filters products by assortments. When false or not set, calls the Configure, Price, Quote (CPQ) API directly without assortment filtering.                                               | Optional             | 68.0              |
| `includeCategoryHierarchies` | Boolean | When true, enriches the response with category hierarchies for all product categories. Each hierarchy contains the complete path from root to leaf with breadcrumb and depth. Currently supported only in the product list API. | Optional             | 68.0              |
