---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42f452fefbdc315ec88c2706f748a95159abd77354942668b48c2dc0025fb0cc
title: Delivery Date Range
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/responses/delivery-date-range.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/delivery-date-range.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72f27bee82798acbe25e5732c374c66cec31c299208a7a12badeebe57ac589a0
products:
  - Industry Solutions
---
# Delivery Date Range

The delivery date range with the earliest and latest allowed dates in YYYY-MM-DD format.

## JSON example

```json
{
  "earliestDeliveryDate": "2026-09-11",
  "latestDeliveryDate": "2026-10-09"
}
```

## Properties

| Property Name          | Type   | Description                                                                                                                   | Filter Group and Version | Available Version |
| ---------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `earliestDeliveryDate` | String | The earliest allowed delivery date, in YYYY-MM-DD format.                                                                     | Small, 68.0              | 68.0              |
| `latestDeliveryDate`   | String | The latest allowed delivery date, in YYYY-MM-DD format. Omitted when no upper bound is configured on the order specification. | Small, 68.0              | 68.0              |
