---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d485190fe813a8632ed39cf62e9475f9b1d967a17eca1f4526d5f5924aad75a
title: "Example: Cancel a Lifecycle-Managed Asset"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/features_asset_lifecycle_cancel_examples.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/features_asset_lifecycle_cancel_examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e6654ec60c42fbd6a167c117d834cb9c156a876c9361483c47263ebc4bfaa3e
products:
  - Salesforce Platform
---
# Example: Cancel a Lifecycle-Managed Asset

Review an example of using Connect REST API to cancel an asset to reflect an early cancellation.

**note:** A lifecycle-managed asset must have at least one asset state period at least 24 hours long.

On 12/01, your customer wants to cancel all 25 of their licenses for the rest of the year. The cancel order results in the following order product.

## Order Product

ID: 1250

Date of Cancellation: 12/01/20 9:00:00am PST

Start Date: 12/01/20 9:00:00am PST

End Date: 12/31/20 8:59:59am PST

Amount: –\$250

Quantity: –25

To represent the cancellation, create an asset state period running from 10/01 through 11/30, but use the same quantity, monthly recurring revenue, and amount as the period that originally ended on 12/31. Because the latest period now runs through 11/30, Customer Asset Lifecycle Management removes all 25 licenses in December from the asset’s total amount. The asset’s `Amount` field reflects the –\$250 in canceled licenses.

## Endpoint

`/services/data/v50.0/asset-management/assets/02iB00000007bZ6IAI/actions/cancel`

## Input

```json
{
  "assetStatePeriod": {
    "startDate": "2020-10-01T09:00:00+08:00",
    "endDate": "2020-11-30T08:59:59+08:00",
    "quantity": 25.0,
    "mrr": 250.0,
    "amount": 500.0
  },

  "assetAction": {
    "category": "Cancellations",
    "actionDate": "2020-12-01T09:00:00+08:00",
    "quantityChange": 5.0,
    "mrrChange": 50.0,
    "amount": 150.0
  },

  "assetActionSources": [
    {
      "transactionDate": "2020-10-01T09:00:00+08:00",
      "startDate": "2020-10-01T09:00:00+08:00",
      "endDate": "2020-12-31T08:59:59+08:00",
      "quantity": -25.0,
      "productAmount": -250.0,
      "referenceEntityItem": "1WLB00000003geJOAQ"
    }
  ]
}
```

## Output

![API output for a sample canceled asset.](https://developer.salesforce.com/media/connect-rest-api/delete_asset_ex1.png)

## See Also

- Cancel Asset
