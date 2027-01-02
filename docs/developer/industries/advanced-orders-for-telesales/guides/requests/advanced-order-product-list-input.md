---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecb5e1d03c833600842be7cc9e67bdf46223fd34744b6cc9050d0d91d37da5bf
title: Advanced Order Product List Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/requests/advanced-order-product-list-input.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/advanced-order-product-list-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8ac4e41f35f949a203e749590338ec69e1bbefa400bb5fbcc80ff685f2a34cb
products:
  - Industry Solutions
---
# Advanced Order Product List Input

The input for the product list. Wraps the Configure, Price, Quote (CPQ) product list with assortment and order specification context.

## JSON example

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

## Properties

| Name                   | Type                                                                                  | Description                                                                                                                                                                                                                                                                                                                                                    | Required or Optional | Available Version |
| ---------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `configurationOptions` | [Product API Configuration Options](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/requests/product-api-configuration-options.md) | Optional configuration flags that control API behavior, such as assortment filtering and category hierarchies.                                                                                                                                                                                                                                                 | Optional             | 68.0              |
| `customerAccountId`    | String                                                                                | The ID of the customer account.                                                                                                                                                                                                                                                                                                                                | Required             | 68.0              |
| `orderSpecId`          | String                                                                                | The ID of the order specification.                                                                                                                                                                                                                                                                                                                             | Required             | 68.0              |
| `productListInput`     | Object                                                                                | The Configure, Price, Quote (CPQ) product list input containing catalog, category, filters, and pricing preferences. For the complete request structure, see [Products List (POST)](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_products_list.htm). | Required             | 68.0              |
