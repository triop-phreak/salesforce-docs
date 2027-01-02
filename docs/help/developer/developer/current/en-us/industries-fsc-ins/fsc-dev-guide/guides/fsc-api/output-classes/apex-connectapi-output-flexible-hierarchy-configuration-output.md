---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8a55cb2b1e11647cd5b6cd729c13bdb0b87f710cfdb8933ff4329f85faa65ae
title: ConnectApi.FlexibleHierarchyConfigurationOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/output-classes/apex-connectapi-output-flexible-hierarchy-configuration-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-configuration-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1cae84e27e3e7e43478632f3e8e0b8b7505dc69c970164975a6614c014b973b
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchyConfigurationOutputRepresentation

Output representation of a flexible hierarchy configuration, including entity display fields, allowed relationships, and rollup definitions.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`displayOrder`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<`String`>|Order in which roles, metrics, and object fields are displayed in the UI, as configured in the flexible hierarchy settings of the org. This list is empty if no order is configured.|68.0|
|`entityDisplayFields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.FlexibleHierarchyConfigurationFieldsToDisplayRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-configuration-fields-to-display.md)>|Entities and the fields to display for each entity.|68.0|
|`id`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the relationship graph definition that's linked to the flexible hierarchy.|68.0|
|`isActive`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates whether the flexible hierarchy is active (`true`) or not (`false`).|68.0|
|`isRuleBased`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates whether the flexible hierarchy is rule-based (`true`) or not (`false`). A flexible hierarchy is rule-based when its relationship graph definition declares rules with a root node.|68.0|
|`name`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Display name of the relationship graph definition that's linked to the flexible hierarchy. This value can be null.|68.0|
|`relationshipList`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.FlexibleHierarchyConfigurationRelationshipRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-configuration-relationship.md)>|Allowed parent-child relationships between entities in the configuration.|68.0|
|`summaryRollupList`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.FlexibleHierarchyConfigurationSummaryRollupRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-configuration-summary-rollup.md)>|Summary rollups that are configured for the flexible hierarchy.|68.0|
|`viewerContext`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Viewer context from which the API is called, such as `graph` or `grid`.|68.0|
