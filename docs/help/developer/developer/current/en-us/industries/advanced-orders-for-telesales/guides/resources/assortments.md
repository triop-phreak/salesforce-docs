---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1dcc0386ad2729dfd5f4ed9989fbfb80ab9ae9d100357e80af31ca577daf707
title: Assortments (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/resources/assortments.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/assortments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5c4d54b0a083f42d7326f778267821fabc765a5ae2e85fb69d9ec96afe19b26
products:
  - Industry Solutions
---
# Assortments (POST)

Returns the list of assortments (authorized product lists) that a customer account is entitled to for a given order specification.

## Resource

```
/connect/macz/assortments
```

## Resource example

```
https://yourInstance.salesforce.com/services/data/v68.0/connect/macz/assortments
```

## Available version

68.0

## HTTP methods

POST

## Request body for POST

See [Assortment Input](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/requests/advanced-order-assortment-input.md).

```json
{
  "customerAccountId": "001RM000004Wk8xYAC",
  "orderSpecId": "0OSRM00000004Cx2AAE"
}
```

| Name                | Type   | Description                                                                                                                  | Required or Optional | Available Version |
| ------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `customerAccountId` | String | The ID of the customer account whose assortments are resolved.                                                               | Required             | 68.0              |
| `orderSpecId`       | String | The ID of the order specification. Determines the assortment resolution strategy and the internal organization unit context. | Required             | 68.0              |

## Response body for POST

See [Assortment Output](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/responses/assortment-output.md).
