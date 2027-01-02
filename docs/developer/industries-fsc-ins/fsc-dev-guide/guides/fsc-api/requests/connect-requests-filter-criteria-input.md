---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c60d21ba3937f08c4c359c2e646038daeb8948e7b43055f48813ea487827145
title: Filter Criteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-filter-criteria-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-filter-criteria-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00be8735c90d7ff3cb58909f5bf3c698f78d51ac75b674644d49153673f2f7a0
products:
  - Financial Services
---

# Filter Criteria

Filter criteria for queries of financial goals and households.

## JSON Example


```nolang
{
  "fieldName": "AccountContactRelation.Roles",
  "operator": "in",
  "value": "BusinessUser,DecisionMaker"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`fieldName`|String|API Name of the field used in the filter.|Required|59.0|
|`operator`|String|Operator used in the filter. Valid values are:<ul><li>`equals`</li><li>`not equals`</li><li>`in`</li></ul>|Required|59.0|
|`value`|String|Value of the field used in the filter.|Required|59.0|

