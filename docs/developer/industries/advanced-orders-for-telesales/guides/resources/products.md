---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 702c5d7a5308b30b3119f185d9c6e6c78a1e4b4d7ce049b98a337b3e18326eae
title: Products (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/resources/products.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/products.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a71003bdd09a3097bad6c28715f58fffeb72291527c41ea44e246e6d0f5a504d
products:
  - Industry Solutions
---
# Products (POST)

Get a filtered product list for a customer account and order specification, with optional assortment-based filtering and category hierarchy enrichment.

## Resource

```
/connect/macz/products
```

## Resource example

```
https://yourInstance.salesforce.com/services/data/v68.0/connect/macz/products
```

## Available version

68.0

## HTTP methods

POST

## Request body for POST

See [Advanced Order Product List Input](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/requests/advanced-order-product-list-input.md).

```json
{
  "productListInput": {
    "catalogId": "0ZSRM0000000Abc4AA",
    "categoryId": "0ZGRM0000000Xyz1AA",
    "limit": 25,
    "offset": 0,
    "enableQualification": true,
    "enablePricing": true,
    "correlationId": "req-0001"
  },
  "customerAccountId": "001RM000004Wk8xYAC",
  "orderSpecId": "0OSRM00000004Cx2AAE",
  "configurationOptions": {
    "filterByAssortment": true,
    "includeCategoryHierarchies": true
  }
}
```

| Name                   | Type                                                                                  | Description                                                                                                                                                                                                                                                                                                                                                    | Required or Optional | Available Version |
| ---------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `configurationOptions` | [Product API Configuration Options](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/requests/product-api-configuration-options.md) | Optional configuration flags that control API behavior, such as assortment filtering and category hierarchies.                                                                                                                                                                                                                                                 | Optional             | 68.0              |
| `customerAccountId`    | String                                                                                | The ID of the customer account.                                                                                                                                                                                                                                                                                                                                | Required             | 68.0              |
| `orderSpecId`          | String                                                                                | The ID of the order specification.                                                                                                                                                                                                                                                                                                                             | Required             | 68.0              |
| `productListInput`     | Object                                                                                | The Configure, Price, Quote (CPQ) product list input containing catalog, category, filters, and pricing preferences. For the complete request structure, see [Products List (POST)](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_products_list.htm). | Required             | 68.0              |

## Response body for POST

See [Advanced Order Product List Output](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/responses/advanced-order-product-list-output.md).
