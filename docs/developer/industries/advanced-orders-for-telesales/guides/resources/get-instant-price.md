---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a46739f5718806b3ca95fe6e291e1b3b2e059e7c5be10ba36d8663b57d81f650
title: Get Instant Price (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/resources/get-instant-price.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/get-instant-price.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6ec46b53a551fcf2d15e4c7d7e051885a573e5f9411ef019aaec7cac654ca18
products:
  - Industry Solutions
---
# Get Instant Price (POST)

Get instant pricing for advanced order line items.

## Resource

```
/connect/macz/get-instant-price
```

## Resource example

```
https://yourInstance.salesforce.com/services/data/v68.0/connect/macz/get-instant-price
```

## Available version

68.0

## HTTP methods

POST

## Request body for POST

See [Get Instant Pricing Input](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/requests/get-instant-pricing-input.md).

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

| Name                | Type   | Description                                                                                                           | Required or Optional | Available Version |
| ------------------- | ------ | --------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `cpqPricingRequest` | Object | The Configure, Price, Quote (CPQ) instant pricing request with records, context, correlation ID, and pricing options. | Optional             | 68.0              |

## Response body for POST

See [Get Instant Pricing Output](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/responses/get-instant-pricing-output.md).
