---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1536e0209cc4996c73b23e9104715dc96787d6a578238c8af9b2222aa9b763a4
title: Sales Transaction Operand Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-sales-transaction-operand-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-sales-transaction-operand-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ccd73861d4090c0f7da5c8eca95ec92da95fc8d74b1190b695e4076fd26d3a6
products:
  - Revenue Cloud
---

# Sales Transaction Operand Input

Input representation of a filter operand for reading sales transaction context data.

## JSON Example


```nolang
{
  "operands": [
    {
      "value": "Draft",
      "type": "STRING"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`value`|String|Operand value used by the filter condition.|Required|67.0|
|`type`|String|Data type of the operand value. Valid values are `STRING`, `NUMBER`, `BOOLEAN`, `DATETIME`, or `DATE`.|Required|67.0|

