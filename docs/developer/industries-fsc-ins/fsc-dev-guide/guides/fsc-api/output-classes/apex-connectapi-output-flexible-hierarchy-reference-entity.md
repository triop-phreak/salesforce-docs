---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46102f331355c2a0bb751973e5f6fd09f4cbfcdb39f00404823289d9b4fac1c9
title: ConnectApi.FlexibleHierarchyReferenceEntityRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/output-classes/apex-connectapi-output-flexible-hierarchy-reference-entity.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-reference-entity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 086277d22e0e405435804bbeb69ba7e9e04d8b9b2b0ee0e76fd3043914771ceb
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchyReferenceEntityRepresentation

Output representation of the reference record of a flexible hierarchy node, or the reference relation record of a flexible hierarchy node relation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`entityType`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|API name of the object of the reference record or reference relation record.|68.0|
|`fields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.EntityFieldRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-entity-field.md)>|Fields of the reference record or reference relation record.|68.0|
