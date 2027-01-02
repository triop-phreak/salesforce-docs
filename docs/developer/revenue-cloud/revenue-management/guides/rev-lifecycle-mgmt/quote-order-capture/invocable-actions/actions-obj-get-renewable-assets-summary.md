---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed0da46b6eed2b95818f0d651bb750a1f2a2d2afcc5ed860a05731df7a4c92d7
title: Get Renewable Assets Summary Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/invocable-actions/actions-obj-get-renewable-assets-summary.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-get-renewable-assets-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9717d73154036b6443c27c7030b231898e13e63e42ef1747198c73c1e1c844d3
products:
  - Revenue Cloud
---

# Get Renewable Assets Summary Action

Retrieve details about renewable assets in a given order. You can use this information to create renewal opportunities.

This action gets pricing data from the OrderEntitiesMapping context mapping within the SalesTransactionContext context definition. Before you use this action, edit the context mapping to map the objects and fields used in your pricing procedure to the nodes and attributes in the context definition.

This action doesn’t support providing a summary with procedure plans. As a result, renewal line items may return a price of zero.

**note:** We recommend adding the same fields and mappings for the Quote and Order objects, and for the Quote Line Item and Order Product objects.

This action is available in API version 64.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/getRenewableAssetsSummary`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`orderId`|id|Required. ID of the order related to the assets to check for renewal opportunities.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`renewableAssetsSummary`|Apex-defined|Summary of the assets associated with the order, including details about renewal opportunities such as renewal pricing information. See [renew_assets_summary Apex Namespace](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/apex_namespace_renew_assets_summary.htm).|

## Example

**POST**

Here's a sample request for the Get Renewable Assets Summary action.


```nolang
{
  "inputs": [
    {
      "orderId": "801xx000003GZ39AAG"
    }
  ]
}
```

Here's a sample response for the Get Renewable Assets Summary action.


```nolang
[
  {
    "actionName": "getRenewableAssetsSummary",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "renewableAssetsSummary": [
        {
          "startDate": "2025-07-22",
          "rootAssetOpportunity": null,
          "renewalPriceDetails": [
            {
              "quantity": 1,
              "netUnitPrice": 0
            }
          ],
          "productId": "01txx0000006i3DAAQ",
          "priceBookId": "01sxx0000005ptpAAA",
          "priceBookEntryId": "01uxx0000008yXCAAY",
          "orderItem": "802xx000001nb1LAAQ",
          "opportunityProductId": null,
          "lastAssetActionSubtype": null,
          "lastAssetAction": "Initial Sale",
          "endDate": "2025-08-21",
          "assetId": "02ixx0000004HKwAAM",
          "account": "001xx000003GZ1XAAW"
        }
      ]
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

