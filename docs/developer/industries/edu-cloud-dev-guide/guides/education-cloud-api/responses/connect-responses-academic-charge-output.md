---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15b9e5defb2976fc49989218e47d0e263e02fb2da11a79a48869a1b2f453efa7
title: Student Academic Charges
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-academic-charge-output.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-academic-charge-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8609872d52dedcf30ca4b3c66866133605ca3a0fb3747d7308429fd644dfe9c
products:
  - Education
---

# Student Academic Charges

Academic charges for a student for an academic interval.

## JSON Example



```nolang
{
  "academicIntervalId": "ACADEMIC_INTERVAL_ID",
  "academicIntervalName": "example",
  "academicOrderItems": [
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
  ],
  "contactId": "CONTACT_ID",
  "primaryCurrency": "USD"
}
```

## Properties

| Property Name          | Type                                                                             | Description                                                            | Filter Group and Version | Available Version |
| ---------------------- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------ | ----------------- |
| `academicIntervalId`   | String                                                                           | The ID of the academic interval that the charges cover.                | Big, 68.0                | 68.0              |
| `academicIntervalName` | String                                                                           | The name of the academic interval that the charges cover.              | Big, 68.0                | 68.0              |
| `academicOrderItems`   | [Student Academic Order Item](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-academic-order-item-output.md)[] | The academic order items for the academic interval.                    | Big, 68.0                | 68.0              |
| `contactId`            | String                                                                           | The contact ID of the student whose academic charges are returned.     | Big, 68.0                | 68.0              |
| `primaryCurrency`      | String                                                                           | The ISO 4217 currency code for the org's default (corporate) currency. | Big, 68.0                | 68.0              |
