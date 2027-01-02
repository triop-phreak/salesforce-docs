---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 474456b38180f348ead857a7434206d6329dd7bd97d2e5f6710b63342b7cee6a
title: Flexible Hierarchy Bulk Validation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-flexible-hierarchy-bulk-validation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-flexible-hierarchy-bulk-validation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fee6bd6d4f0997bf01e55fcf517db5b5e0256be85945fb36c0105bc00f572734
products:
  - Financial Services
---

# Flexible Hierarchy Bulk Validation Input

Input representation to validate flexible hierarchies in bulk asynchronously.

## JSON Example


```nolang
{
  "filters": {
    "conditions": [
      {
        "column": "Name",
        "operator": "Equals",
        "value": "SalesHierarchy"
      }
    ],
    "expression": "0"
  },
  "hierarchyIds": [
    "001xx000003DGQyAAO",
    "001xx000003DGQzAAO"
  ],
  "shouldIncludeAllHierarchies": false
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`filters`|[Flexible Hierarchy Filters Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-flexible-hierarchy-filters-input.md)|Object that contains filter criteria to dynamically select the flexible hierarchies for validation.|Required if `shouldIncludeAllHierarchies` is `false` and `hierarchyIds` list is empty.|66.0|
|`hierarchyIds`|String[]|IDs of flexible hierarchies for validation. <br/>If this list is specified, it takes precedence over the `filters` parameter.|Required if `shouldIncludeAllHierarchies` is set to false.|66.0|
|`shouldInclude​AllHierarchies`|Boolean|Indicates whether all the flexible hierarchies that are in draft state must be included for validation (`true`) or not (`false`). <br/>If set to `true`, this parameter takes the highest precedence, and values that are specified in `hierarchyIds` and `filters` are not considered for validation.|Optional|66.0|

