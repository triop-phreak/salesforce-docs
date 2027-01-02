---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 913e0d78ea1c01e061a0117596df37a967aa65be7cd4ac8bc6e72bb79ce151e8
title: ConnectApi.FlexibleHierarchyBulkValidationInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/input-classes/apex-connectapi-input-flexible-hierarchy-bulk-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-flexible-hierarchy-bulk-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a0ae5755e9cc0d905a6588975af55e65557b3c92852dae99d5c187bb15fe2d2
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchyBulkValidationInputRepresentation

Input representation to validate flexible hierarchies in bulk asynchronously.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`filters`|[`FlexibleHierarchyFiltersInputRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-flexible-hierarchy-filters.md)|Object that contains filter criteria to dynamically select the flexible hierarchies for validation.|Required if matches both of these criteria.<ul><li>`shouldIncludeAllHierarchies` is `false`, and</li><li>`hierarchyIds` list is empty</li></ul>|66.0|
|`hierarchyIds`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<`String`>|IDs of flexible hierarchies for validation.<br/>If this list is specified, it takes precedence over the `filters` parameter.|Required if `shouldIncludeAllHierarchies` is set to `false`.|66.0|
|`shouldIncludeAllHierarchies`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates whether all the flexible hierarchies that are in draft state must be included for validation (`true`) or not (`false`).<br/>If set to `true`, this parameter takes the highest precedence, and any values in `hierarchyIds` and `filters` are not considered for validation.|Optional|66.0|

