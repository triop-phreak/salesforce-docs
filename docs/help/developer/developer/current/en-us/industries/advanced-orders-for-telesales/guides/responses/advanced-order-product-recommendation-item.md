---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 767ce34257008933959b785417a7867a7da7face4639a51298f4e54933418f2a
title: Advanced Order Product Recommendation Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/responses/advanced-order-product-recommendation-item.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/advanced-order-product-recommendation-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6a0ec4d09b4a9ac17f5424759ede3933c69f7a45ee8ce029298d4f2f23b4c39
products:
  - Industry Solutions
---
# Advanced Order Product Recommendation Item

A historical product with Configure, Price, Quote (CPQ) product details and aggregated quantities per unit of measure from past orders.

## JSON example

```json
{
  "productId": "01tRM000000P9UuYAK",
  "recommendedQuantities": [
    {
      "unitOfMeasureId": "0RLRM0000001AbcAAE",
      "quantity": 12,
      "orderItemSpecId": "0OSRM00000004Cx2AAE"
    }
  ],
  "productDetails": {
    "id": "01tRM000000P9UuYAK",
    "name": "Premium Widget",
    "productCode": "WIDGET-001",
    "description": "Premium widget, case of 12"
  }
}
```

## Properties

| Property Name           | Type                                                                                         | Description                                                                                         | Filter Group and Version | Available Version |
| ----------------------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `productDetails`        | Object                                                                                       | The complete product details retrieved from the Configure, Price, Quote (CPQ) product list service. | Small, 68.0              | 68.0              |
| `productId`             | String                                                                                       | The ID of the Product2 record.                                                                      | Small, 68.0              | 68.0              |
| `recommendedQuantities` | [Advanced Order Recommended Quantity](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/responses/advanced-order-recommended-quantity.md)[] | The aggregated quantities per unit of measure.                                                      | Small, 68.0              | 68.0              |
