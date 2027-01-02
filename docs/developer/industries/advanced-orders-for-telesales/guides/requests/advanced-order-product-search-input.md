---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0cad534c3a28bbe031bdede213db0cf8cb26b7dad45fa4f3a172a92eb45fbd0e
title: Advanced Order Product Search Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/requests/advanced-order-product-search-input.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/advanced-order-product-search-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34996c0b07afb1e0dc027271f9738ae65e1a8f0303d36a34c5f15d5df6dedeac
products:
  - Industry Solutions
---
# Advanced Order Product Search Input

The input for searching products. Wraps the Configure, Price, Quote (CPQ) product search with assortment and order specification context.

## JSON example

```json
{
  "searchInput": {
    "searchTerm": "widget",
    "catalogId": "0ZSRM0000000Abc4AA",
    "limit": 25,
    "offset": 0,
    "enablePricing": true,
    "correlationId": "req-0001"
  },
  "customerAccountId": "001RM000004Wk8xYAC",
  "orderSpecId": "0OSRM00000004Cx2AAE",
  "configurationOptions": {
    "filterByAssortment": true
  }
}
```

## Properties

| Name                   | Type                                                                                  | Description                                                                                                                                                                                                                                                                                                                                              | Required or Optional | Available Version |
| ---------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `configurationOptions` | [Product API Configuration Options](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/requests/product-api-configuration-options.md) | Optional configuration settings that control API behavior, such as assortment filtering.                                                                                                                                                                                                                                                                 | Optional             | 68.0              |
| `customerAccountId`    | String                                                                                | The ID of the customer account.                                                                                                                                                                                                                                                                                                                          | Required             | 68.0              |
| `orderSpecId`          | String                                                                                | The ID of the order specification.                                                                                                                                                                                                                                                                                                                       | Required             | 68.0              |
| `searchInput`          | Object                                                                                | The Configure, Price, Quote (CPQ) product search input that contains the search term, filters, and pagination. For the complete request structure, see [Global Search (POST)](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_global_search.htm). | Required             | 68.0              |
