---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed0627907af92d097e65de635f4e2a2e97f0a921ea0348b51b9a6707b057c92c
title: Stock Rotation Field Criteria Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/channel-revenue-management/stock-rotation/business-apis/requests/connect-requests-stock-rotation-field-criteria-input.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/connect-requests-stock-rotation-field-criteria-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1206b8707908fb2f967efc6bf338a774c40e2754f65b4d8566264c16474bfb91
products:
  - Sales Cloud
---

# Stock Rotation Field Criteria Input

Individual filter criteria for stock rotation operations

## JSON Example

```nolang
{
  "filterCriteria": [
    {
      "fieldApiName": "Industry__c",
      "operator": "Equals",
      "filterValues": [
        "Healthcare"
      ]
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`fieldApiName`|String|The API name of the field to filter on.|Required|66.0|
|`filterValues`|Array of String|The values used to filter line items based on the field and operator.|Required|66.0|
|`operator`|String|The comparison operator applied to the field. Valid values are:<ul><li>`Contains`</li><li>`Equals`</li><li>`GreaterThan`</li><li>`GreaterThanOrEqual`</li><li>`In`</li><li>`LessThan`</li><li>`LessThanOrEqual`</li><li>`NotEquals`</li><li>`NotIn`</li></ul>|Required|66.0|

