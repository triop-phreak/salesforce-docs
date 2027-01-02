---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15d988cb87f4dd5ebcf19550e0d5a46599ed51a0ce3e24d823055cd83097a76a
title: Clone Sales Transaction Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-clone-sales-transaction-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-clone-sales-transaction-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51acde9c1ecc4ace34bf85fe88db864d90f347c41aeaf52ff55b261b597145d0
products:
  - Revenue Cloud
---

# Clone Sales Transaction Input

Input representation of the request to clone records within a sales transaction.

## JSON Example

This is a sample request to clone a record within a sales transaction.


```nolang
{
  "recordIds": ["0QLxx0000004CBYGA2"],
  "salesTransactionId": "0Q0xx0000004CE0CAM"
}
```

This is a sample request to clone all line items in a ramped group within a sales transaction.


```nolang
{
  "recordIds": ["0QLxx0000004CBYGA2"],
  "salesTransactionId": "0Q0xx0000004CE0CAM",
  "options": {
    "lineScope": "AllLines"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`recordIds`|String[]|ID of the record to be cloned. You can specify a single record ID only.|Required|64.0|
|`salesTransactionId`|String|ID of the sales transaction related to the record IDs to clone.|Required|64.0|
|`options`|[Clone Options Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-clone-options-input.md)|Specifies options to clone a ramp segment within a sales transaction. You can clone only the last ramp segment.|Optional|65.0|

