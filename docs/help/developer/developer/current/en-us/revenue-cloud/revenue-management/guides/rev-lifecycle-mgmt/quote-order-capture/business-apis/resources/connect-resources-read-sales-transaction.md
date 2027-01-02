---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d9ccfe4097deaed9ed21d7d53c447759a5de296ed8a7ff6a242bd202efe52b0
title: Read Sales Transaction (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/resources/connect-resources-read-sales-transaction.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-read-sales-transaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f248c8f4d428d6cf0f7f17e337717ca4de5a35061487ef63c4b122d45802280
products:
  - Revenue Cloud
---

# Read Sales Transaction (POST)

Retrieve sales transaction data efficiently from an initialized or a hydrated context.

## Resource


```nolang
/connect/revenue/transaction-management/sales-transactions/actions/read
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/revenue/transaction-management/sales-transactions/actions/read
```

## Available Version

65.0

## HTTP Methods

POST

## Request Body for POST

**JSON Examples**


```nolang
{
  "contextId": "008d27d7-e004-4906-a949-ee7d7c323c77",
  "batchIndices": [
    0,
    1
  ],
  "sobjectFieldMap": {
    "Quote": [],
    "QuoteLineItem": [
      "Quantity",
      "Product2Id"
    ]
  },
  "filters": [
    {
      "sobjectName": "Quote",
      "fieldName": "Status",
      "operator": "Equals",
      "operands": [
        {
          "value": "Draft",
          "type": "STRING"
        }
      ]
    }
  ]
}
```


```nolang
{
  "contextId": "0RSxx0000004C92GAE",
  "queryTags": [
    "QuoteLineItem"
  ],
  "filters": [
    {
      "nodeName": "SalesTransactionItem",
      "attributeName": "DmlStatus",
      "operator": "In",
      "operands": [
        {
          "value": "Inserted",
          "type": "STRING"
        },
        {
          "value": "Updated",
          "type": "STRING"
        }
      ]
    }
  ]
}
```


```nolang
{
  "contextId": "0RSxx0000004C92GAE",
  "shouldReturnMetadataOnly": true
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`batchIndices`|List\<Integer>|List of batch indices to fetch. The indices are zero-based. If you include this property, the API returns only the specified batches. This property supports fetching multiple batches in parallel.|Optional|68.0|
|`contextId`|String|ID of the context to retrieve the data records.|Required|65.0|
|`filters`|List\<[Sales Transaction Filter Condition](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-sales-transaction-filter-condition-input.md#properties)>|Filter conditions to query the context data.|Optional|67.0|
|`queryTags`|List\<String>|List of objects that must be retrieved from the context.|Optional|65.0|
|`shouldReturnMetadataOnly`|Boolean|Indicates whether to return only batch metadata without fetching batch data (`true`) or not (`false`).|Optional|68.0|
|`sobjectFieldMap`|Map\<String, List\<String>>|Mapping of an sObject name to a list. The list includes the sObject field names on the object or can be an empty list. An empty list specifies that all fields on the object must be queried.|Optional|67.0|

## Response Body for POST

[Read Sales Transaction](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-read-sales-transaction-output.md)

