---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25c1dbaa1c629f6ed672128615abcd09dca094be68732843119fc89e69a04cf9
title: Batch Records
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-batch-records-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-batch-records-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 322feedc4a46fbc527d71d05c315926f5eb3f8e10657b66b99057490edd4196f
products:
  - Revenue Cloud
---

# Batch Records

Output representation of a single batch and the records that it contains.

## JSON Example

This example response shows a single batch and the records that it contains.


```nolang
{
  "batchIndex": 0,
  "batchRecords": {
    "records": {
      "Quote": [
        {
          "data": {
            "Id": "0Q0d2700000AbCdEAAV",
            "Name": "Q-00001",
            "Status": "Draft",
            "GrandTotalAmount": 1500.00,
            "hasDeletedLines": true
          }
        }
      ],
      "QuoteLineItem": [
        {
          "data": {
            "Id": "0QLd2700000XyZaBAAX",
            "Quantity": 2,
            "Product2Id": "01td2700000PqRsTAAV"
          }
        },
        {
          "data": {
            "Id": "0QLd2700000XyZaCAAX",
            "Quantity": 5,
            "Product2Id": "01td2700000PqRsUAAV"
          }
        }
      ]
    }
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`batchIndex`|Integer|Zero-based index of the batch.|Small, 68.0|68.0|
|`batchRecords`|[Read Sales Transaction Records](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-read-sales-transaction-records-output.md)|Records that the batch contains.|Small, 68.0|68.0|

