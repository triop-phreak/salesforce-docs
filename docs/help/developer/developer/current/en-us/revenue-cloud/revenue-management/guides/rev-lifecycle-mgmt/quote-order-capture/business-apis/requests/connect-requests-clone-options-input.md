---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f8348094e5dcad747c7ac5406871c86b1484c41e24bf5c8c4e7b3753ca69d66
title: Clone Options Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-clone-options-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-clone-options-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6eeedda59564a31e8096b5b9f52b8c66382d04cc4813c806a0aac06284bc829
products:
  - Revenue Cloud
---

# Clone Options Input

Input representation of the options to clone a sales transaction.

## JSON Example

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
|`recordTypeId`|String|ID of the record type related to the record to clone.|Optional|65.0|
|`lineScope`|String|Specifies the scope for cloning a ramp segment. You can clone only the last ramp segment. This property determines which line items must be cloned and added to the cloned segment. Valid values are `AllLines`—Specifies whether all line items in a ramped group must be cloned or `RampedLinesOnly`—Specifies whether only the ramped line items must be cloned. A segment identifier is created for the newly cloned line items, ensuring date continuity between the existing and cloned segment.|Optional|65.0|

