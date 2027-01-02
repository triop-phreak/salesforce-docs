---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81c0be3c9bbe8079a7943079f6adb867e53acb9ddf45b7734811a18a4bad2855
title: ConnectApi.FlexibleHierarchyConfigurationRelationshipRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/output-classes/apex-connectapi-output-flexible-hierarchy-configuration-relationship.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-flexible-hierarchy-configuration-relationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b311f59c66922b5c57d7c5c5f6a2d9ae0c088cd04f53df2b623bb7c725f366af
products:
  - Financial Services
---

# ConnectApi.FlexibleHierarchyConfigurationRelationshipRepresentation

Allowed parent-child relationship between entities in a flexible hierarchy configuration.



|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`childNodeEntityApiName`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|API name of the object the child node represents.|66.0|
|`junctionObjectProperties`|[Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm)\<`String`, `String`>|Map that contains the properties of a junction object. This includes the API name of the junction object and the API names of the parent and child lookup fields on that junction object.|66.0|
|`parentNodeEntityApiName`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|API name of the object the parent node represents.|66.0|
