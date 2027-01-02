---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e7c1dc58241b1e08d42182575256e2682483aaad52089fb5ffec17386d2aa4a
title: ConnectApi.FlexibleHierarchyRelationInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/input-classes/apex-connectapi-input-flexible-hierarchy-relation.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-flexible-hierarchy-relation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02e085afbd4bff414082e8ef2fed699e7a961ab273ac62331a2ad7680e3f267f
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchyRelationInputRepresentation

Input representation for a relation to add between the nodes of a flexible hierarchy.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`predecessorId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the reference record of the parent flexible hierarchy node.|Required|68.0|
|`relatedRecordObject`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|API name of the object of the record specified in `relationId`. To create a plain structural parent-child relation, don't specify `relationId` and `relatedRecordObject`.|Required if `relationId` is specified.|68.0|
|`relationId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of a separate record, such as an AccountAccountRelation record, that provides additional business context for the parent-child link. This value isn't the ID of the link itself. To create a plain structural parent-child relation, don't specify `relationId` and `relatedRecordObject`.|Required if `relatedRecordObject` is specified.|68.0|
|`successorId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the reference record of the child flexible hierarchy node.|Required|68.0|
