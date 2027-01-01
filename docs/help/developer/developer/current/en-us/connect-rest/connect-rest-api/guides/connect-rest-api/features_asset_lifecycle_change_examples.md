---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c4e5ec87066338ac5ab26f391deed7b0fe5f23d46f229370c144c70591d7139
title: "Example: Change a Lifecycle-Managed Asset"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/features_asset_lifecycle_change_examples.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/features_asset_lifecycle_change_examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0f112308adff8b9844778a0b97679a537441f0408e5037fab6b78521b0cb458
products:
  - Salesforce Platform
---
# Example: Change a Lifecycle-Managed Asset

Review an example of using Connect REST API to amend an asset after a new lifecycle event.

On 10/01, your customer wants to increase number of licenses by 10 from October through December. They make an amendment order that creates the following order product.

## Order Product

ID: 1237

Date of Sale: 10/01/20 2:00:00pm PST

Start Date: 10/01/20 9:00:00am PST

End Date: 12/31/20 8:59:59am PST

Amount: \$600

Quantity: 10

Build an integration that calls the Change Asset resource and passes an asset action source, asset action, and two asset state periods. The first asset state period represents the period from 07/01 through 09/30, with a license quantity of 20. The second asset state period represents the period from 10/01 through 12/31, with a license quantity of 25. The asset action provides information on what type of change took place, when the change occurred, and the change in quantity, amount, and/or monthly recurring revenue.

## Endpoint

`/services/data/v50.0/asset-management/assets/02iB00000007bZ6IAI/actions/change`

## Input

```json
{
  "assetStatePeriods": [
    {
      "startDate": "2020-07-01T09:00:00+08:00",
      "endDate": "2020-09-30T08:59:59+08:00",
      "quantity": 20.0,
      "mrr": 200.0,
      "amount": 600.0
    },
    {
      "startDate": "2020-10-01T09:00:00+08:00",
      "endDate": "2020-12-31T08:59:59+08:00",
      "quantity": 25.0,
      "mrr": 250.0,
      "amount": 750.0
    }
  ],

  "assetAction": {
    "category": "Upsells",
    "actionDate": "2020-10-01T14:00:00+08:00",
    "quantityChange": 5.0,
    "mrrChange": 50.0,
    "amount": 150.0
  },

  "assetActionSources": [
    {
      "transactionDate": "2020-10-01T14:00:00+08:00",
      "startDate": "2020-10-01T09:00:00+08:00",
      "endDate": "2020-12-31T08:59:59+08:00",
      "quantity": 5.0,
      "productAmount": 150.0,
      "referenceEntityItem": "1WLB00000003geJOAQ"
    }
  ]
}
```

## Output

![Asset change 1](https://developer.salesforce.com/media/connect-rest-api/change_asset_ex1.png)

## See Also

- Change Asset
