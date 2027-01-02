---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f09aa34ee3f5b60e578ee0f375bead3fed0e2a3538fa432368ca81221a01b38
title: Advanced Order Delivery Date Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/responses/advanced-order-delivery-date-output.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/advanced-order-delivery-date-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07f2273778d1003d4f9f0bd295d28fc4161bba8a91516272f46ab9898b6b0bfb
products:
  - Industry Solutions
---
# Advanced Order Delivery Date Output

The output that contains the calculated delivery date and validation result.

## JSON example

```json
{
  "deliveryDateRange": {
    "earliestDeliveryDate": "2026-09-11",
    "latestDeliveryDate": "2026-10-09"
  },
  "nonWorkingDaysConfiguration": {
    "nonWorkingDays": ["Saturday", "Sunday"]
  },
  "isSuccess": true,
  "errors": []
}
```

## Properties

| Property Name                 | Type                                                                           | Description                                                                                               | Filter Group and Version | Available Version |
| ----------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `deliveryDateRange`           | [Delivery Date Range](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/responses/delivery-date-range.md)                     | The earliest and latest allowed delivery dates. Null if validation failed.                                | Small, 68.0              | 68.0              |
| `errors`                      | [Assortment Error](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/responses/assortment-error.md)[]                         | The list of errors returned if the operation failed. This list is empty when the operation is successful. | Small, 68.0              | 68.0              |
| `isSuccess`                   | Boolean                                                                        | Indicates whether the delivery date calculation was successful (true) or not (false).                     | Small, 68.0              | 68.0              |
| `nonWorkingDaysConfiguration` | [Nonworking Days Configuration](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/responses/nonworking-days-configuration.md) | The non-working weekday configuration for the order specification.                                        | Small, 68.0              | 68.0              |
