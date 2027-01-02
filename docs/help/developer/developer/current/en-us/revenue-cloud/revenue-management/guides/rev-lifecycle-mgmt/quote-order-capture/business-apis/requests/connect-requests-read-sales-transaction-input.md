---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 494201f5d2520f067b6e672599ed014fb8229a9f97675e61c2ff3c3c45556745
title: Read Sales Transaction Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-read-sales-transaction-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-read-sales-transaction-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62644e75549760ce321f88412f9bf4c48faead0460b60605640ab98df3c44591
products:
  - Revenue Cloud
---

# Read Sales Transaction Input

Input representation of the filter criteria details to read a sales transaction.

## JSON Examples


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`batchIndices`|List\<Integer>|List of batch indices to fetch. The indices are zero-based. If you include this property, the API returns only the specified batches. This property supports fetching multiple batches in parallel.|Optional|68.0|
|`contextId`|String|ID of the context to retrieve the data records.|Required|65.0|
|`filters`|List\<[Sales Transaction Filter Condition](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-sales-transaction-filter-condition-input.md#properties)>|Filter conditions to query the context data.|Optional|67.0|
|`queryTags`|List\<String>|List of objects that must be retrieved from the context.|Optional|65.0|
|`shouldReturnMetadataOnly`|Boolean|Indicates whether to return only batch metadata without fetching batch data (`true`) or not (`false`).|Optional|68.0|
|`sobjectFieldMap`|Map\<String, List\<String>>|Mapping of an sObject name to a list. The list includes the sObject field names on the object or can be an empty list. An empty list specifies that all fields on the object must be queried.|Optional|67.0|

