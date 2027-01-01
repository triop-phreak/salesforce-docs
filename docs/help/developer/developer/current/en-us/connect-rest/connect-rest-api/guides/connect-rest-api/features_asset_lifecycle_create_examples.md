---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 738fec5648fac128e2b491163f91927d9cc2445086a7551a6a3f39363e79cd1d
title: "Example: Generate a Lifecycle-Managed Asset"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/features_asset_lifecycle_create_examples.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/features_asset_lifecycle_create_examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 749785a08843002566219531bc73838305b065fd783a5c9ad927a266452becde
products:
  - Salesforce Platform
---
# Example: Generate a Lifecycle-Managed Asset

Review examples of using Connect REST API to create an asset and start tracking its quantity, amount, and monthly recurring revenue over its lifecycle.

## Generate an Asset for a Single Order Product

Your sales rep sold a collection of mobile device management subscriptions to a local school district. The order product for the sale has the following values.

### Order Product

ID: 1234

Date of Sale: 09/05/19 4:00:00pm PST

Start Date: 01/01/20 9:00:00am PST

End Date: 12/31/20 8:59:59am PST

Amount: \$1,200

Quantity: 10

Build an integration that calls the Generate Asset API to generate an asset, asset action source, asset action, and asset state period.

### Endpoint

`/services/data/v50.0/asset-management/assets/actions/generate`

### Input

```json
{
  "accountId": "001B000001KDI7BIAX",
  "assetName": "MDM Subscription",
  "productId": "01tB0000000q2FFIAY",
  "currencyIsoCode": "USD",

  "assetStatePeriods": [
    {
      "startDate": "2020-01-01T09:00:00-08:00",
      "endDate": "2020-12-31T08:59:59-08:00",
      "quantity": 10.0,
      "mrr": 100.0,
      "amount": 1200.0
    }
  ],

  "assetAction": {
    "category": "Initial Sale",
    "actionDate": "2019-09-05T16:00:00-08:00",
    "quantityChange": 10.0,
    "mrrChange": 100.0,
    "amount": 1200.0
  },

  "assetActionSources": [
    {
      "transactionDate": "2019-09-05T16:00:00-08:00",
      "startDate": "2020-01-01T09:00:00-08:00",
      "endDate": "2020-12-31T08:59:59-08:00",
      "quantity": 10.0,
      "productAmount": 1200.0,
      "referenceEntityItem": "1WLB00000003geJOAQ"
    }
  ]
}
```

### Output

![Asset creation 1](https://developer.salesforce.com/media/connect-rest-api/create_asset_ex1.png)

## Generate an Asset for a Ramped Deal

Your sales rep sold a ramped deal for mobile device management subscriptions. The customer has 10 licenses for 01/01 through 06/30 and 20 licenses for 07/01 through 12/31. You want to recognize all the transactions as one asset.

### Order Product

ID: 1234

Date of Sale: 09/05/19 4:00:00pm PST

Start Date: 01/01/20 9:00:00am PST

End Date: 06/30/20 8:59:59am PST

Amount: \$600

Quantity: 10

### Order Product 2

ID: 1235

Date of Sale: 09/05/19 4:00:00pm PST

Start Date: 07/01/20 9:00:00am PST

End Date: 12/31/20 8:59:59am PST

Amount: \$1,200

Quantity: 20

In this case, you make one Generate Asset API call that passes in data for two asset state periods. The first asset state period represents the period from 01/01 through 06/30, with a quantity of 10. The second asset state period represents the period from 07/01 through 12/31, with a quantity of 20.

### Endpoint

/services/data/v50.0/asset-management/assets/actions/generate

### Input

```json
{
  "accountId": "001B000001KDI7BIAX",
  "assetName": "MDM Subscription",
  "productId": "01tB0000000q2FFIAY",
  "currencyIsoCode": "USD",

  "assetStatePeriods": [
    {
      "startDate": "2020-01-01T09:00:00+08:00",
      "endDate": "2020-06-30T08:59:59+08:00",
      "quantity": 10.0,
      "mrr": 100.0,
      "amount": 600.0
    },
    {
      "startDate": "2020-07-01T09:00:00+08:00",
      "endDate": "2020-12-31T08:59:59+08:00",
      "quantity": 20.0,
      "mrr": 200.0,
      "amount": 1200.0
    }
  ],

  "assetAction": {
    "category": "Initial Sale",
    "actionDate": "2019-09-05T16:00:00+08:00",
    "quantityChange": 20.0,
    "mrrChange": 200.0,
    "amount": 1800.0
  },

  "assetActionSources": [
    {
      "transactionDate": "2019-09-05T16:00:00+08:00",
      "startDate": "2020-01-01T09:00:00+08:00",
      "endDate": "2020-06-30T08:59:59+08:00",
      "quantity": 10.0,
      "productAmount": 600.0,
      "referenceEntityItem": "1WLB00000003geJOAQ"
    },
    {
      "transactionDate": "2019-09-05T16:00:00+08:00",
      "startDate": "2020-07-01T09:00:00+08:00",
      "endDate": "2020-12-31T08:59:59+08:00",
      "quantity": 20.0,
      "productAmount": 1200.0,
      "referenceEntityItem": "02iB00000007bYhIAI"
    }
  ]
}
```

### Output

![Asset creation 2](https://developer.salesforce.com/media/connect-rest-api/create_asset_ex2.png)

## See Also

- Generate Asset
