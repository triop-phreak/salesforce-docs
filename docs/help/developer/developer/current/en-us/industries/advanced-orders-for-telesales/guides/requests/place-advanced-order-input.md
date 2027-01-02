---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8464ac2ea8e8697b1e808afd127f22f357b4fa595aa3364f14b70806be69a505
title: Place Advanced Order Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/requests/place-advanced-order-input.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/place-advanced-order-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0ca882f51776cf18b65e156f84b5c2c8a9bef0b52f42924a8f347bb44e69ddf
products:
  - Industry Solutions
---
# Place Advanced Order Input

The input for the Place Advanced Order Transaction API. Wraps the standard Place Sales Transaction input with industry-specific context for Manufacturing, Automotive, and Consumer Goods.

## JSON example

```json
{
  "placeSalesTransactionRequest": {
    "pricingPref": "System",
    "configurationPref": {
      "configurationMethod": "Skip"
    },
    "graph": {
      "graphId": "freeItemDemo",
      "records": [
        {
          "referenceId": "refOrder",
          "record": {
            "attributes": {
              "type": "Order",
              "method": "PATCH",
              "id": "801LT000018IrK5YAK"
            }
          }
        }
      ]
    }
  },
  "enforceValidation": false
}
```

## Properties

| Name                           | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                  | Required or Optional | Available Version |
| ------------------------------ | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `enforceValidation`            | Boolean | Whether to enforce validation rules, such as minimum order quantity (MOQ), product availability, lead times, and agreement terms.                                                                                                                                                                                                                                                            | Required             | 68.0              |
| `placeSalesTransactionRequest` | Object  | The Place Sales Transaction request containing the complete transaction graph, pricing preferences, and configuration options. For the complete request structure, see [Place Sales Transaction (POST)](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_place_sales_transaction.htm). | Required             | 68.0              |
