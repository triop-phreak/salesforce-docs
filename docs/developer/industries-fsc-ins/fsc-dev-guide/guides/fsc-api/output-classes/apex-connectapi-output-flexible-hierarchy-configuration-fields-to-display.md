---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fb74fea52707310755ac5375ea28589541554baca5595b4d7ada154264371b5
title: ConnectApi.FlexibleHierarchyConfigurationFieldsToDisplayRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/output-classes/apex-connectapi-output-flexible-hierarchy-configuration-fields-to-display.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-configuration-fields-to-display.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba72512dbebdc0105314ccae96572a927471d9da65cd1fa208d6133afed46532
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchyConfigurationFieldsToDisplayRepresentation

Output representation of the fields to display for an entity in a flexible hierarchy configuration.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`entityName`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|API name of the standard object that's included in the configuration.|68.0|
|`fieldsToDisplay`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<`String`>|API names of the fields to display in the graph or grid viewer.|68.0|
|`showRelatedContacts`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates whether to show related contacts (`true`) or not (`false`). This property applies only to the Account object.|68.0|
