---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29526b974fefece6eda2f4b3803b2f366b57d05eb27a933552b68824506a7b65
title: ConnectApi.FlexibleHierarchyFiltersInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/input-classes/apex-connectapi-input-flexible-hierarchy-filters.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-flexible-hierarchy-filters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb755365c8515e9fcab2e85ccef2195ac0c5c8db9ac020f074dd36a7fe353365
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchyFiltersInputRepresentation

Input representation for filter conditions and expression used in bulk validation

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`conditions`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.FlexibleHierarchyBulkValidationFilterInputRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-flexible-hierarchy-bulk-validation-filter.md)>|List of the conditions based on which the flexible hierarchies are filtered for validation. Each condition defines a field, an operator, and a value.|Optional|66.0|
|`expression`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Logical expression that uses the zero-based index, such as 0, 1, and 2, to combine the rules from the `conditions` list.<br/>For example, if you provide three conditions, the expression "0 OR (1 AND 2)" means the API validates hierarchies that match either the first condition (index 0) or both the second (index 1) and third (index 2) conditions together.|Optional|66.0|

