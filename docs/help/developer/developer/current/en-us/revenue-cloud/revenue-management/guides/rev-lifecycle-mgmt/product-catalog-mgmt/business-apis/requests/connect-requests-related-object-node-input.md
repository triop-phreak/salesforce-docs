---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8de17a815449cb89e76a81eefda34503247a1239a34148846a3874532486d983
title: Related Object Node Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-related-object-node-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-related-object-node-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19e246fc9804521c5905cda98c5cb401aaeda92380ee54d3926538e1edd1e5f8
products:
  - Revenue Cloud
---

# Related Object Node Input

Input representation of the details of a related object node.

**JSON Example**


```nolang
 "relatedObjectNodes": [
    {
      "relatedObjectAPIName": "ProductRampSegment",
      "pageSize": 20,
      "offSet": 0
    },
    {
      "relatedObjectAPIName": "ProductUsageGrant",
      "pageSize": 10,
      "offSet": 0,
      "filter": {
        "criteria": [
          {
            "property": "status",
            "operator": "eq",
            "value": "active"
          },
          {
            "property": "effectivestartdate",
            "operator": "lte",
            "value": "2024-06-25"
          },
          {
            "criteriaType": "CustomWhereCondition",
            "value": "(effectiveenddate = null OR effectiveenddate >= 2024-06-25)"
          }
        ]
      }
    }
  ]
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`filter`|[Criteria](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-criteria.md)[]|Criteria to filter records. The supported properties are `StartDate`, `EndDate`, or `Status`. The supported operators are `eq`, `gte`, or `lte`. The supported related object is ProductUsageGrant. If multiple criteria are specified, then the resultant criteria are combined by using the `and` operator.|Optional|62.0|
|`offSet`|Integer|Number of records to skip. The default value is 0.|Optional|62.0|
|`pageSize`|Integer|Number of records per page. Valid values are from 1 through 100. If unspecified, the default value is 100.|Optional|62.0|
|`relatedObject​APIName`|String|API name of the related object to return the records for. The supported related objects are ProductRampSegment and ProductUsageGrant.|Required|62.0|

