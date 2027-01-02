---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a02303c28da079dc4dabe5ee8697068d2b39d2f7776137213962355b2220b185
title: Flexible Hierarchy Filters Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-flexible-hierarchy-filters-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-flexible-hierarchy-filters-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aeab6a8f34ca3e9d75bb34c7f66b2b7f815143a13e7a43dd74fead67fe4c63c0
products:
  - Financial Services
---

# Flexible Hierarchy Filters Input

Input representation for filter conditions and expression used in bulk validation.

## JSON Example


```nolang
{
  "conditions": [
    {
      "column": "Name",
      "operator": "Equals",
      "value": "SalesHierarchy"
    },
    {
      "column": "Status",
      "operator": "Equals",
      "value": "Draft"
    }
  ],
  "expression": "0 AND 1"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`conditions`|[Flexible Hierarchy Bulk Validation Filter Input[]](connect-requests-flexible-hierarchy-bulk-validation-filter-input.md)|List of the conditions based on which the flexible hierarchies are filtered for validation. Each condition defines a field, an operator, and a value.|Optional|66.0|
|`expression`|String|Logical expression that uses the zero-based index, such as 0, 1, and 2, to combine the rules from the `conditions` list.<br/>For example, if you provide three conditions, the expression "0 OR (1 AND 2)" indicates that the API validates hierarchies that match either the first condition (index 0) or both the second (index 1) and third (index 2) conditions together.|Optional|66.0|

