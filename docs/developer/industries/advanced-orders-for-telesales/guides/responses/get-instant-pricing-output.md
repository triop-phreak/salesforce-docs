---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0dc53c2fb76329a13cf907faabddaa6ba4939e83c7ab9b25933d04860e20e75
title: Get Instant Pricing Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/responses/get-instant-pricing-output.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/get-instant-pricing-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60d6602f1685469fc5399e98e2304a3f8a9db12582d91c0f59d28d50c40459d6
products:
  - Industry Solutions
---
# Get Instant Pricing Output

The output for the Advanced Order Instant Pricing API. Wraps the Configure, Price, Quote (CPQ) pricing response with manufacturing metadata.

## JSON example

```json
{
  "cpqPricingResponse": {
    "success": true,
    "correlationId": "req-0001",
    "contextId": "ctx-0001",
    "records": [
      {
        "referenceId": "refItem1",
        "record": {
          "attributes": {
            "type": "OrderItem"
          },
          "Product2Id": "01tRM000000P9UuYAK",
          "Quantity": 10,
          "TotalPrice": 499.9
        }
      }
    ]
  }
}
```

## Properties

| Property Name        | Type   | Description                                                                                                             | Filter Group and Version | Available Version |
| -------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `cpqPricingResponse` | Object | The Configure, Price, Quote (CPQ) pricing response with priced records, success status, correlation ID, and context ID. | Small, 68.0              | 68.0              |
