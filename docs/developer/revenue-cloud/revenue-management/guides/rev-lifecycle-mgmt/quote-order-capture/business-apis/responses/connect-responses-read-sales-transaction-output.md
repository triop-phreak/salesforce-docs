---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c6b295f50bd8c290089f924603741f37de7352e54cde084129642d13c6221d6
title: Read Sales Transaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-read-sales-transaction-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-read-sales-transaction-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94003a3ed0675e65e71824aed293dc96687554969790fa344834ed7fe9c71f7d
products:
  - Revenue Cloud
---

# Read Sales Transaction

Output representation of the request to read a sales transaction.

## JSON Examples


```nolang
{
  "response": {
    "isSuccess": true,
    "batchMetadata": {
      "parentContextId": "008d27d7-e004-4906-a949-ee7d7c323c77",
      "totalBatches": 3,
      "batchId": "b1f2c3d4-5678-90ab-cdef-1234567890ab"
    },
    "batches": [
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
      },
      {
        "batchIndex": 1,
        "batchRecords": {
          "records": {
            "QuoteLineItem": [
              {
                "data": {
                  "Id": "0QLd2700000XyZaDAAX",
                  "Quantity": 1,
                  "Product2Id": "01td2700000PqRsVAAV"
                }
              }
            ]
          }
        }
      }
    ]
  }
}
```


```nolang
{
  "isSuccess": false,
  "errors": [
    {
      "errorCode": "INVALID_API_INPUT",
      "message": "Specify either queryTags or sObjectEntitiesToFields in the request."
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`batches`|[Batch Records](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-batch-records-output.md)[]|List of the requested batches and their records. The API returns this property when you fetch specific batches by using the `batchIndices` property.|Small, 68.0|68.0|
|`batchMetadata`|[Batch Metadata](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-batch-metadata-output.md)|Metadata that describes the available batches for the context, such as the total number of batches. The API returns this property when you request only the batch metadata or when you fetch specific batches.|Small, 68.0|68.0|
|`errors`|[Place Sales Transaction Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-place-sales-transaction-error-response.md)[]|List of errors encountered during the processing of the API request.|Small, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Small, 65.0|65.0|
|`response`|[Read Sales Transaction Records](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-read-sales-transaction-records-output.md)[]|Contains a map of keys and associated values. The keys are record type names, such as a Quote or QuoteLineItem, and values are lists of records of that type.|Small, 65.0|65.0|

