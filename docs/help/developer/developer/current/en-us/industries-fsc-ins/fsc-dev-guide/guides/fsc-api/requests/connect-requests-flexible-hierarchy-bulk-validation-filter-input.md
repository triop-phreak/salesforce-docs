---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe468463eae99fbf0dea87d7bb0257e9c6c0fb9ed798f1d982a318f991fd27ea
title: Flexible Hierarchy Bulk Validation Filter Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-flexible-hierarchy-bulk-validation-filter-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-flexible-hierarchy-bulk-validation-filter-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 896fada394cbb5f8719fde8056974c61a2a09770ef2470037b11a082035b7294
products:
  - Financial Services
---

# Flexible Hierarchy Bulk Validation Filter Input

Input representation for a filter criterion used in bulk validation.

## JSON Example


```nolang
{
  "column": "Name",
  "operator": "Equals",
  "value": "SalesHierarchy"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`column`|String|API name of the flexible hierarchy field for filtering.|Optional|66.0|
|`operator`|String|Operator to apply for filter condition. Valid values are: <ul><li>Equals</li><li>Not equals</li><li>Greater than</li><li>Less than</li><li>Greater than equals to</li><li>Less than equals to</li></ul>|Optional|66.0|
|`value`|String|Value for `column`.|Optional|66.0|

