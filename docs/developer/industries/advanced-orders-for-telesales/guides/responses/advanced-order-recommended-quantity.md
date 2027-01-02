---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f3042c7080c378b6b9d66cad7cc617180bae35ae529bfbf48a75af82463e392
title: Advanced Order Recommended Quantity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/responses/advanced-order-recommended-quantity.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/advanced-order-recommended-quantity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c226be1081a1cf554a75d42940234c18052449778717f746592b57acf64fce2f
products:
  - Industry Solutions
---
# Advanced Order Recommended Quantity

The aggregated quantity for a specific unit of measure and order item specification combination.

## JSON example

```json
{
  "unitOfMeasureId": "0RLRM0000001AbcAAE",
  "quantity": 12,
  "orderItemSpecId": "0OSRM00000004Cx2AAE"
}
```

## Properties

| Property Name     | Type    | Description                                                                                                    | Filter Group and Version | Available Version |
| ----------------- | ------- | -------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `orderItemSpecId` | String  | The ID of the order item specification that this quantity belongs to. Null if it isn't set on the order items. | Small, 68.0              | 68.0              |
| `quantity`        | Integer | The aggregated quantity for this unit of measure based on the specified operation type.                        | Small, 68.0              | 68.0              |
| `unitOfMeasureId` | String  | The ID of the unit of measure record.                                                                          | Small, 68.0              | 68.0              |
