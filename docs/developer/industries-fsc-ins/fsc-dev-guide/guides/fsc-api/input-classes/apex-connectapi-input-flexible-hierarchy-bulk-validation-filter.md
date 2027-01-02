---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f198e9161a2f362b0b4e65821e70b237ac62e55a071e0f30c2c9c1a7ac521e2e
title: ConnectApi.FlexibleHierarchyBulkValidationFilterInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/input-classes/apex-connectapi-input-flexible-hierarchy-bulk-validation-filter.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-flexible-hierarchy-bulk-validation-filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9bf6c122a8309b657df0517422206b08a3f24b43f5441aaa06fe63ed1cf76fde
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchyBulkValidationFilterInputRepresentation

Input representation for a filter criterion used in bulk validation.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`column`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|API name of the flexible hierarchy field for filtering.|Optional|66.0|
|`operator`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Operator to apply for filter condition. Valid values are: <ul><li>Equals</li><li>Not equals</li><li>Greater than</li><li>Less than</li><li>Greater than equals to</li><li>Less than equals to</li></ul>|Optional|66.0|
|`value`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Value for `column`.|Optional|66.0|

