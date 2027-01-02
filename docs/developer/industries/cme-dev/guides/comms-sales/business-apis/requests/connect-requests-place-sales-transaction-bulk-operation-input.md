---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a6f8d7fad25fcc374197c7fa2b4e24904878182cbc81b369a7ef4d7744beae4
title: Sales Transaction Bulk Operation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-place-sales-transaction-bulk-operation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-place-sales-transaction-bulk-operation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1449e3326ebf1d63fbe4225ef890ed76117756dc1a6a48266bf1c423303b08df
products:
  - Industry Solutions
---

# Sales Transaction Bulk Operation Input

Input representation of the details of a request to perform bulk operations for specified quote line items or order products.

## JSON Example

This sample request deletes the quote line item that's specified in the `graph` property.


```nolang
{
  "pricingPref": "System",
  "graph": {
    "graphId": "updateQuote",
    "records": [
      {
        "referenceId": "refQuote",
        "record": {
          "attributes": {
            "method": "PATCH",
            "type": "Quote",
            "id": "801xx000003GZ9bAAG"
          }
        }
      }
    ]
  },
  "bulkOperations": [
    {
      "method": "Delete",
      "targetEntity": "QuoteLineItem"
    }
  ]
}
```

This sample request modifies the discount for all lines in a quote line group. Additionally, this request modifies the margin for all lines in another quote line group. The details of quote line groups are specified by using filter conditions.


```nolang
{
  "pricingPref": "System",
  "graph": {
    "graphId": "updateQuote",
    "records": [
      {
        "referenceId": "refQuote",
        "record": {
          "attributes": {
            "method": "PATCH",
            "type": "Quote",
            "id": "0Q0SG000000Awlt0AC"
          }
        }
      }
    ]
  },
  "bulkOperations": [
    {
      "method": "Patch",
      "targetEntity": "QuoteLineItem",
      "targetFields": {
        "Discount": "50"
      },
      "filters": [
        {
          "field": "QuoteLineGroup",
          "operator": "eq",
          "value": [
            "1C9SG0000000IrO0AU"
          ],
          "index": "1"
        }
      ],
      "condition": "1"
    },
    {
      "method": "Patch",
      "targetEntity": "QuoteLineItem",
      "targetFields": {
        "Margin": "20"
      },
      "filters": [
        {
          "field": "QuoteLineGroup",
          "operator": "eq",
          "value": [
            "1C9SG0000000IrO0AP"
          ],
          "index": "1"
        }
      ],
      "condition": "1"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`condition`|String|Number that's assigned to a filter condition for sequential processing of filters.|Optional|65.0|
|`filters`|[Sales Transaction Bulk Operation Filter](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-place-sales-transaction-bulk-operation-filter.md)[]|Details of the filter conditions.|Optional|65.0|
|`method`|String|Action that you want to perform on the specified object. Valid values are:<br/><ul><li>`Delete`</li><li>`Patch`</li></ul>|Optional|65.0|
|`targetEntity`|String|You can perform bulk operations on these target objects: <ul><li>QuoteLineItem</li><li>QuoteLineGroup</li><li>OrderItem</li><li>OrderItemGroup</li></ul>|Optional|65.0|
|`targetFields`|Map\<String, Object>|Fields of the specified target object on which you want to perform the operation.|Optional|65.0|

