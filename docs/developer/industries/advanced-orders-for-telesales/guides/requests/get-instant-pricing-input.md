---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 439c5070f0519f9997742495bcf36f212dcd5f5091a42710d757193e68d462ac
title: Get Instant Pricing Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/requests/get-instant-pricing-input.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/get-instant-pricing-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 024417c006d6d13fa7559c5c4cfe32b4079a88019c11dd661c4462558d55fd71
products:
  - Industry Solutions
---
# Get Instant Pricing Input

The input for the Advanced Order Instant Pricing API. Wraps the Configure, Price, Quote (CPQ) instant pricing request with manufacturing context.

## JSON example

```json
{
  "cpqPricingRequest": {
    "correlationId": "req-0001",
    "contextId": "ctx-0001",
    "records": {
      "recordsList": [
        {
          "referenceId": "refItem1",
          "record": {
            "attributes": {
              "type": "OrderItem",
              "method": "POST"
            },
            "Product2Id": "01tRM000000P9UuYAK",
            "Quantity": 10
          }
        }
      ]
    }
  }
}
```

## Properties

| Name                | Type   | Description                                                                                                           | Required or Optional | Available Version |
| ------------------- | ------ | --------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `cpqPricingRequest` | Object | The Configure, Price, Quote (CPQ) instant pricing request with records, context, correlation ID, and pricing options. | Optional             | 68.0              |
