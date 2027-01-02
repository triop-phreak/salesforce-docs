---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ceeb6afd615e50006ad9a36c052bb0b8396bc14fd63e95f3eba6403812937b0
title: Sales Transaction Bulk Operation Filter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-place-sales-transaction-bulk-operation-filter.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-place-sales-transaction-bulk-operation-filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd08c41dfe5d55b6b80aa7318ad8a9ecb7577ec4925a9d1464151210f37fc98c
products:
  - Industry Solutions
---

# Sales Transaction Bulk Operation Filter

Input representation of the filter conditions to perform bulk operations on quote line items or order products.

## JSON Example


```nolang
{
  "filters": [
    {
      "field": "QuoteLineGroup",
      "operator": "eq",
      "value": [
        "1C9SG0000000IrO0AU"
      ],
      "index": "1"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`field`|String|Field that you want to filter on the specified target object.|Optional|65.0|
|`index`|Integer|Indexing to use to filter the results. The index value uniquely identifies the set of specified filters. In case of multiple filters, each filter has a unique index.|Optional|65.0|
|`operator`|String|Operator to use to filter the results. Valid values are:<br/><ul><li>`Eq`—Equals</li><li>`Ne`—Not equals</li><li>`Lt`—Less than</li><li>`Lte`—Less than and equals</li><li>`Gt`—Greater than</li><li>`Gte`—Greater than and equals</li><li>`In`—In</li></ul>|Optional|65.0|
|`value`|Object|Value to use to filter the results.|Optional|65.0|

