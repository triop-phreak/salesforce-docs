---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0626b290efc4ad38c0fcdfb4ffd91c70cebc9c1742290dd9c3a9903131a1bde8
title: Advanced Order Delivery Date Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/requests/advanced-order-delivery-date-input.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/advanced-order-delivery-date-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31f244983a0c9d67ed06edfb3b9759e8026dcb93293c50a3caaa18da765de725
products:
  - Industry Solutions
---
# Advanced Order Delivery Date Input

The input for calculating and validating a delivery date based on the order specification's lead-time configuration.

## JSON example

```json
{
  "orderSpecId": "0OSRM00000004Cx2AAE",
  "orderStartDate": "2026-09-08"
}
```

## Properties

| Name             | Type   | Description                                                                                                                        | Required or Optional | Available Version |
| ---------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `orderSpecId`    | String | The ID of the order specification used to determine lead time and working day configuration.                                       | Required             | 68.0              |
| `orderStartDate` | String | An optional start date for the delivery date calculation, in YYYY-MM-DD format. If no date is specified, the current date is used. | Optional             | 68.0              |
