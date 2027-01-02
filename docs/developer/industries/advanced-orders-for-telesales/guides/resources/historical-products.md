---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d24e18cb2a0a1fcbb2703a67c17afb921302905cdda6b4f70483e33eb34b21d
title: Historical Products (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/resources/historical-products.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/historical-products.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9aea3f81ee5d0ba61993288d7413fe4aeb3d57b4aca4fe3233db542cdc9d8cb7
products:
  - Industry Solutions
---
# Historical Products (POST)

Get the products a customer previously ordered, with quantities aggregated by unit of measure.

## Resource

```
/connect/macz/historical-product
```

## Resource example

```
https://yourInstance.salesforce.com/services/data/v68.0/connect/macz/historical-product
```

## Available version

68.0

## HTTP methods

POST

## Request body for POST

See [Advanced Order Product Recommendation Input](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/requests/advanced-order-product-recommendation-input.md).

```json
{
  "customerAccountId": "001RM000004Wk8xYAC",
  "orderSpecId": "0OSRM00000004Cx2AAE",
  "operationType": "avg",
  "orderStatuses": ["Activated"],
  "orderItemSpecIds": ["0OSRM00000004Cx2AAE"],
  "includeProductDetails": true
}
```

| Name                    | Type     | Description                                                                                                                                                                                                                                | Required or Optional | Available Version |
| ----------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `customerAccountId`     | String   | The ID of the customer account.                                                                                                                                                                                                            | Required             | 68.0              |
| `includeProductDetails` | Boolean  | If true, retrieves full product details from Configure, Price, Quote (CPQ) Product Discovery and includes them in the productDetails field. The default value is false.                                                                    | Optional             | 68.0              |
| `operationType`         | String   | The aggregation operation used to calculate product quantities across multiple orders. Determines how quantity is calculated when a product appears in multiple orders. Valid values are sum, avg, min, and max. The default value is avg. | Optional             | 68.0              |
| `orderItemSpecIds`      | String[] | An optional list of order item specification IDs to filter order items by. Only items that match these specifications are included in recommendations.                                                                                     | Optional             | 68.0              |
| `orderSpecId`           | String   | The ID of the order specification that defines the lookback period and order template.                                                                                                                                                     | Required             | 68.0              |
| `orderStatuses`         | String[] | An optional list of order statuses to filter by, such as Draft or Activated. If no status is specified, all statuses are included.                                                                                                         | Optional             | 68.0              |

## Response body for POST

See [Advanced Order Product Recommendation Output](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/responses/advanced-order-product-recommendation-output.md).
