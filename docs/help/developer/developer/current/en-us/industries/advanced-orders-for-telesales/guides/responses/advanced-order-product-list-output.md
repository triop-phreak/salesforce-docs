---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c94fdf959bf2824f04b78983435f26d56f2decfe64fe87d4177a0219132e519
title: Advanced Order Product List Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/responses/advanced-order-product-list-output.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/advanced-order-product-list-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0377f5a53a84bba96fb4a56f654e68bf17dbc89fe913c9ea91407128f64c48db
products:
  - Industry Solutions
---
# Advanced Order Product List Output

The product list output. Contains the Configure, Price, Quote (CPQ) product list enhanced with assortment and order specification metadata.

## JSON example

```json
{
  "productListOutput": {
    "result": [
      {
        "id": "01tRM000000P9UuYAK",
        "name": "Premium Widget",
        "productCode": "WIDGET-001"
      }
    ],
    "total": 1,
    "limit": 25,
    "offSet": 0,
    "correlationId": "req-0001",
    "contextId": "ctx-0001"
  },
  "categoryHierarchies": [
    {
      "categoryId": "0ZGRM0000000Xyz1AA",
      "depth": 2,
      "path": [
        {
          "id": "0ZGRM0000000Root1AA",
          "name": "All Products",
          "parentCategoryId": null,
          "level": 1
        },
        {
          "id": "0ZGRM0000000Xyz1AA",
          "name": "Beverages",
          "parentCategoryId": "0ZGRM0000000Root1AA",
          "level": 2
        }
      ]
    }
  ],
  "orderProductSpecListingBehaviour": [
    {
      "id": "0OSRM00000004Cx2AAE",
      "name": "Standard Order Spec",
      "listingBehaviour": "Open"
    }
  ],
  "assortmentIds": ["0ASRM00000004Cx2AAE"],
  "isSuccess": true,
  "errors": []
}
```

## Properties

| Property Name                      | Type                                                                                           | Description                                                                                                                                                                                                                | Filter Group and Version | Available Version |
| ---------------------------------- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `assortmentIds`                    | String[]                                                                                       | The list of assortment IDs that were used to filter the products.                                                                                                                                                          | Small, 68.0              | 68.0              |
| `categoryHierarchies`              | [Category Hierarchy Output](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/responses/category-hierarchy-output.md)[]                       | The list of category hierarchies for all categories in the product results. Each hierarchy contains the complete path from root to leaf with breadcrumb and depth. Populated only when includeCategoryHierarchies is true. | Small, 68.0              | 68.0              |
| `errors`                           | [Assortment Error](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/responses/assortment-error.md)[]                                         | The list of errors. This list is empty when the operation is successful. Each error has an error code and an error message.                                                                                                | Small, 68.0              | 68.0              |
| `isSuccess`                        | Boolean                                                                                        | Indicates whether the operation was successful (true) or not (false).                                                                                                                                                      | Small, 68.0              | 68.0              |
| `orderProductSpecListingBehaviour` | [Order Product Spec Listing Behaviour](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/responses/order-product-spec-listing-behaviour.md)[] | The list of order product specifications, each with an ID, name, and listing behavior (Open or Closed).                                                                                                                    | Small, 68.0              | 68.0              |
| `productListOutput`                | Object                                                                                         | The Configure, Price, Quote (CPQ) product list output that contains products, facets, and pagination information.                                                                                                          | Small, 68.0              | 68.0              |
