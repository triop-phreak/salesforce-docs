---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e44977f93bb82ca6c4aac63463842f9a24ca628a5e8379fb6c2a740169bc0a24
title: Student Academic Order Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-academic-order-item-output.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-academic-order-item-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b56cd5492d57b2693d749f1401c5e3c619b31ff3ff5d90ce00109093f4b73cde
products:
  - Education
---

# Student Academic Order Item

An academic order item returned in a student's academic charges.

## JSON Example



```nolang
{
  "academicOrderId": "ACADEMIC_ORDER_ID",
  "currencyIsoCode": "USD",
  "orderId": "ORDER_ID",
  "orderProductId": "ORDER_PRODUCT_ID",
  "productClassificationCode": "example",
  "productClassificationId": "PRODUCT_CLASSIFICATION_ID",
  "productClassificationName": "example",
  "productFamily": "example",
  "productId": "PRODUCT_ID",
  "productName": "example",
  "settlementStatus": "Settled",
  "totalPrice": 0.0
}
```

## Properties

| Property Name               | Type   | Description                                                                                                                    | Filter Group and Version | Available Version |
| --------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `academicOrderId`           | String | The ID of the AcademicOrder that the order item belongs to.                                                                    | Big, 68.0                | 68.0              |
| `currencyIsoCode`           | String | The ISO 4217 currency code that applies to the monetary values in this order item.                                             | Big, 68.0                | 68.0              |
| `orderId`                   | String | The ID of the Order that the order item belongs to.                                                                            | Big, 68.0                | 68.0              |
| `orderProductId`            | String | The ID of the OrderItem (order product).                                                                                       | Big, 68.0                | 68.0              |
| `productClassificationCode` | String | The code of the classification referenced by the product’s Based On field.                                                     | Big, 68.0                | 68.0              |
| `productClassificationId`   | String | The ID of the classification referenced by the product’s Based On field.                                                       | Big, 68.0                | 68.0              |
| `productClassificationName` | String | The name of the classification referenced by the product’s Based On field.                                                     | Big, 68.0                | 68.0              |
| `productFamily`             | String | The Product2.Family of the order item's product.                                                                               | Big, 68.0                | 68.0              |
| `productId`                 | String | The ID of the Product2 for the order item.                                                                                     | Big, 68.0                | 68.0              |
| `productName`               | String | The Product2.Name of the order item's product.                                                                                 | Big, 68.0                | 68.0              |
| `settlementStatus`          | String | The settlement status of the order item. Valid values are `Settled`, `Partially Settled`, `Not Settled`, and `Not Applicable`. | Big, 68.0                | 68.0              |
| `totalPrice`                | Double | The total price of the order item.                                                                                             | Big, 68.0                | 68.0              |
