---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd83645ca5bfd2caa42beb0d4f0833c2abca5e1fea2a10b4505db92830103b89
title: Unlock Transaction Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-unlock-transaction-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-unlock-transaction-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88961e129bf20ae161aae4fa60997e088bad2fbf9d2ae7685650552d906a1b17
products:
  - Revenue Cloud
---

# Unlock Transaction Input

Input representation of the details of the request to unlock a sales transaction.

## JSON Example

This example shows a sample request to unlock a stuck sales transaction calculation.


```nolang
{
  "salesTransactionIds": ["0Q0xx0000004CIiCAM"]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`sales​Transaction​Ids`|String[]|List of record IDs, such as a quote or an order, whose calculation status is unlocked. This release supports only one record ID.|Required|68.0|

