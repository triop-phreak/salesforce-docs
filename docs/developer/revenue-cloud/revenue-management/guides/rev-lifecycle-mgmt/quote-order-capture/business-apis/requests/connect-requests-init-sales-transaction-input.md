---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15d32d13051f4c73dc23cfda64793e56ccbe2c31a56ce192f9af06ae4fe7559e
title: Initialize Sales Transaction Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-init-sales-transaction-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-init-sales-transaction-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fccce1f914a24ae7b03dc7ec94ef7d49c5b9925edd1cab0ac75a293f82792ab8
products:
  - Revenue Cloud
---

# Initialize Sales Transaction Input

Input representation of the request details to build or retrieve a sales transaction's context.

## JSON Example

This example shows a request to build or retrieve the context for a quote.


```nolang
{
  "salesTransactionId": "0Q0xx0000000001CAA"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`salesTransactionId`|String|ID of the sales transaction, such as a quote or an order, to build or retrieve the context for.|Required|68.0|
