---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 764bb5bbd6403c0fcea4bb2f7596a4812b954f9e5b13a63bb51bc237a0d6bca2
title: Advanced Order Product Search Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/responses/advanced-order-product-search-output.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/advanced-order-product-search-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4905a50e6f7f2d74b39f9c154ab9293592984c3bdb27eb2e93ee17e58a03b84c
products:
  - Industry Solutions
---
# Advanced Order Product Search Output

The product search output. Contains Configure, Price, Quote (CPQ) search results enhanced with order specification metadata and optional category hierarchies.

## JSON example

```json
{
  "searchOutput": {
    "correlationId": "req-0001",
    "catalogId": "0ZSRM0000000Abc4AA",
    "contextId": "ctx-0001",
    "result": [
      {
        "id": "01tRM000000P9UuYAK",
        "name": "Premium Widget",
        "productCode": "WIDGET-001"
      }
    ],
    "total": 1,
    "limit": 25,
    "apiStatus": {
      "statusCode": 200,
      "messages": []
    }
  },
  "categoryHierarchies": [],
  "isSuccess": true,
  "errors": []
}
```

## Properties

| Property Name         | Type                                                                     | Description                                                                                                                                                      | Filter Group and Version | Available Version |
| --------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `categoryHierarchies` | [Category Hierarchy Output](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/responses/category-hierarchy-output.md)[] | The list of category hierarchies for all categories in the search results. Populated only when includeCategoryHierarchies is true.                               | Small, 68.0              | 68.0              |
| `errors`              | [Assortment Error](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/responses/assortment-error.md)[]                   | The list of errors returned if the operation failed. Each error contains an error code and an error message. The list is empty when the operation is successful. | Small, 68.0              | 68.0              |
| `isSuccess`           | Boolean                                                                  | Indicates whether the operation was successful (true) or not (false).                                                                                            | Small, 68.0              | 68.0              |
| `searchOutput`        | Object                                                                   | The Configure, Price, Quote (CPQ) product search output that contains products, facets, and pagination information.                                              | Small, 68.0              | 68.0              |
