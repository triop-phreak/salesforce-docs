---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3838cdad231e70a28aff1f6d9ac89c6b5b5d8a5f30f1e14733ec45b96e969c40
title: Assortment Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/responses/assortment-output.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/assortment-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d65f02e3f4ea2fc62336ea88e228ed28b1fe8808938d5b8926afd03618f7c40
products:
  - Industry Solutions
---
# Assortment Output

The list of assortments, with their types and products, and the order product specification listing behavior.

## JSON example

```json
{
  "assortments": [
    {
      "id": "0ASRM00000004Cx2AAE",
      "type": "AuthorizationList",
      "products": [{ "id": "01tRM000000P9UuYAK" }]
    }
  ],
  "errors": [],
  "isSuccess": true,
  "orderProductSpecListingBehaviour": [
    {
      "id": "0OSRM00000004Cx2AAE",
      "name": "Standard Order Spec",
      "listingBehaviour": "Open"
    }
  ]
}
```

## Properties

| Property Name                      | Type                                                                                           | Description                                                                                                                 | Filter Group and Version | Available Version |
| ---------------------------------- | ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `assortments`                      | [Assortment Item](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/responses/assortment-item.md)[]                                           | The list of assortments, each with an ID, type, and product IDs.                                                            | Small, 68.0              | 68.0              |
| `errors`                           | [Assortment Error](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/responses/assortment-error.md)[]                                         | The list of errors. This list is empty when the operation is successful. Each error has an error code and an error message. | Small, 68.0              | 68.0              |
| `isSuccess`                        | Boolean                                                                                        | Indicates whether the operation was successful (true) or not (false).                                                       | Small, 68.0              | 68.0              |
| `orderProductSpecListingBehaviour` | [Order Product Spec Listing Behaviour](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/responses/order-product-spec-listing-behaviour.md)[] | The list of order product specifications, each with an ID, name, and listing behavior (Open or Closed).                     | Small, 68.0              | 68.0              |
