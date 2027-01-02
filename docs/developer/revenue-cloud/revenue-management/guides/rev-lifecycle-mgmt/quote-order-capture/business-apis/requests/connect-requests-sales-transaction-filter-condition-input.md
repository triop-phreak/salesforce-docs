---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4c2a87eaefeba532ed14b8f5eb0d7bf0b690c0217452229217d78d9661d0877
title: Sales Transaction Filter Condition Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-sales-transaction-filter-condition-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-sales-transaction-filter-condition-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0d81a9f3c71eaa1ec4e348635f3d720e50370b6214a759f104a28fb5cded026
products:
  - Revenue Cloud
---

# Sales Transaction Filter Condition Input

Input representation of filter conditions used to query sales transaction context data.

## JSON Example


```nolang
{
  "filters": [
    {
      "sObjectName": "Quote",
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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`sObjectName`|String|Name of the sObject that contains the field to filter on.|Required if the `fieldName` property value isn’t specified. Or, specify the `nodeName` and `attributeName` property values.|67.0|
|`fieldName`|String|Name of the field on the specified sObject to filter on.|Required if the `sObjectName` property value isn’t specified. Or, specify the `nodeName` and `attributeName` property values.|67.0|
|`operator`|String|Operator to use to filter the results. Valid values are `Equals`, `NotEquals`, `Gt`—Greater Than, `GtEq`—Greater Than or Equals, `Lt`—Less Than, `LtEq`—Less Than or Equals, or `In`.|Required|67.0|
|`nodeName`|String|Name of the context node to apply filtering on.|Optional|67.0|
|`attributeName`|String|Name of the node attribute to apply filtering on.|Optional|67.0|
|`operands`|[Sales Transaction Operand](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-sales-transaction-operand-input.md#properties)[]|Operand values with explicit value and type metadata.|Required|67.0|
|`underlyingFilters`|[Sales Transaction Filter Condition](#properties)[]|Nested filter conditions used to compose a composite filter.|Optional|67.0|
|`operatorLogic`|String|Logical expression that defines how underlying filters are combined. Valid values are `AND` or `OR`.|Optional|67.0|

