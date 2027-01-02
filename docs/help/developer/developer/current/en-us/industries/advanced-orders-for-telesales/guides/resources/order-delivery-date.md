---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68bb237cc7ddd4bcca919271e611672c09aeec2de8cfc7a8bc42a7f77a2fc300
title: Order Delivery Date (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/resources/order-delivery-date.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/order-delivery-date.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f2f50e3d4baa11eef4ebbfbe87cb2957af40a2000d27fc211162f38d1343bfa
products:
  - Industry Solutions
---
# Order Delivery Date (POST)

Get the valid delivery date range for an order based on the order specification's lead-time configuration.

## Resource

```
/connect/macz/order-delivery-date
```

## Resource example

```
https://yourInstance.salesforce.com/services/data/v68.0/connect/macz/order-delivery-date
```

## Available version

68.0

## HTTP methods

POST

## Request body for POST

See [Advanced Order Delivery Date Input](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/requests/advanced-order-delivery-date-input.md).

```json
{
  "orderSpecId": "0OSRM00000004Cx2AAE",
  "orderStartDate": "2026-09-08"
}
```

| Name             | Type   | Description                                                                                                                        | Required or Optional | Available Version |
| ---------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `orderSpecId`    | String | The ID of the order specification used to determine lead time and working day configuration.                                       | Required             | 68.0              |
| `orderStartDate` | String | An optional start date for the delivery date calculation, in YYYY-MM-DD format. If no date is specified, the current date is used. | Optional             | 68.0              |

## Response body for POST

See [Advanced Order Delivery Date Output](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/responses/advanced-order-delivery-date-output.md).
