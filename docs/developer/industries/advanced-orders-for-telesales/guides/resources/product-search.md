---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8191245cb583d7ec2333af5f3126474e7134fad799ba5817a1268a6e0585899e
title: Product Search (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/resources/product-search.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/product-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd1d9621f13989a7cec3db7a182a1cd651b83e64346c641a33ded2674eb49bf6
products:
  - Industry Solutions
---
# Product Search (POST)

Search the product catalog for a customer account and order specification, optionally filtered by assortment.

## Resource

```
/connect/macz/products/search
```

## Resource example

```
https://yourInstance.salesforce.com/services/data/v68.0/connect/macz/products/search
```

## Available version

68.0

## HTTP methods

POST

## Request body for POST

See [Advanced Order Product Search Input](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/requests/advanced-order-product-search-input.md).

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

| Name                   | Type                                                                                  | Description                                                                                                                                                                                                                                                                                                                                              | Required or Optional | Available Version |
| ---------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `configurationOptions` | [Product API Configuration Options](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/requests/product-api-configuration-options.md) | Optional configuration settings that control API behavior, such as assortment filtering.                                                                                                                                                                                                                                                                 | Optional             | 68.0              |
| `customerAccountId`    | String                                                                                | The ID of the customer account.                                                                                                                                                                                                                                                                                                                          | Required             | 68.0              |
| `orderSpecId`          | String                                                                                | The ID of the order specification.                                                                                                                                                                                                                                                                                                                       | Required             | 68.0              |
| `searchInput`          | Object                                                                                | The Configure, Price, Quote (CPQ) product search input that contains the search term, filters, and pagination. For the complete request structure, see [Global Search (POST)](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_global_search.htm). | Required             | 68.0              |

## Response body for POST

See [Advanced Order Product Search Output](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/responses/advanced-order-product-search-output.md).
