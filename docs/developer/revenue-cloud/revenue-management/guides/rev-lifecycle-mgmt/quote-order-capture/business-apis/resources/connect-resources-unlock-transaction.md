---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a293889719c4569d5a6b912b10ed725acaff41df92d6f08824a30d208c65da2
title: Unlock Transaction (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/resources/connect-resources-unlock-transaction.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-unlock-transaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fdc4469e612bc75872fad9762781750784c00bfe582262cb3fc3cdde24988ec
products:
  - Revenue Cloud
---

# Unlock Transaction (POST)

Unlock a quote or order whose calculation is stuck in a non-terminal status so that you can retry the transaction.

Use this API when a [Place Sales Transaction](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-place-sales-transaction.md) call is stuck in a non-terminal calculation status. The API sets the calculation status to the appropriate failure status, such as `ConfigurationFailed` or `PriceCalculationFailed` so that you can retry the transaction. To use this API, you need the `userCanAccessRLMPlaceSalesTransaction` or `userCanAccessCoreCPQ` permission.

Keep these considerations in mind when you use this API.

-   This release supports only one record ID in the `salesTransactionIds` property.
-   If the calculation status is already one of the terminal statuses, such as `CompletedWithPricing`, `CompletedWithoutPricing`, `CompletedWithTax`, `PriceCalculationFailed`, or `ConfigurationFailed`, the API returns an error and doesn’t change the status.

## Resource


```nolang
/revenue/transaction-management/sales-transactions/actions/unlock-transaction
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/revenue/transaction-management/sales-transactions/actions/unlock-transaction
```

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**

This example shows a sample request to unlock a stuck sales transaction calculation.


```nolang
{
  "salesTransactionIds": ["0Q0xx0000004CIiCAM"]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`sales​Transaction​Ids`|String[]|List of record IDs, such as a quote or an order, whose calculation status is unlocked. This release supports only one record ID.|Required|68.0|

## Response Body for POST

[Unlock Transaction](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-unlock-transaction-output.md)

