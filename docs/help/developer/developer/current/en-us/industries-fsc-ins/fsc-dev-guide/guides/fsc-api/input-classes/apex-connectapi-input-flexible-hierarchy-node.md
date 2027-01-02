---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dba6e6eebd4064b899dce953ed21fcdc0fbb279d3fd58bdca74f0f5570ce4157
title: ConnectApi.FlexibleHierarchyNodeInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/input-classes/apex-connectapi-input-flexible-hierarchy-node.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-flexible-hierarchy-node.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c51916481653d62e0989b2fed629c4e34a3897c1c162bca9c024df8d196a23df
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchyNodeInputRepresentation

Input representation for a node to add to a flexible hierarchy.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`nodeRole`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Role of the flexible hierarchy node within the hierarchy.|Optional|68.0|
|`referenceRecordId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the record, such as an account or a contact, that the new flexible hierarchy node refers to.|Required|68.0|
|`referenceRecordObject`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|API name of the object that the record specified in `referenceRecordId` belongs to.|Required|68.0|
|`sourceSystemIdentifier`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the external source system.|Optional|68.0|
|`sourceSystemName`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Name of the external system, if the data of the node is synced or mapped from an external source.|Optional|68.0|
