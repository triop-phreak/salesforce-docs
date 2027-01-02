---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6db65ca4a8df51cbefac4b0b8dafdeaa677cf7418bb59a8328abb4948ed12618
title: getFlexibleHierarchyStructure(hierarchyId, offset)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/methods/apex-connectapi-flexiblehierarchyconnect-getflexiblehierarchystructure-1.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-flexiblehierarchyconnect-getflexiblehierarchystructure-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 282d7348ab11189ad2dd3d73146c61a3cc39ac2b84e68be09b565cddc2773805
products:
  - Financial Services
---

# `getFlexibleHierarchyStructure(hierarchyId, offset)`

Get an indented text outline of the nodes in a flexible hierarchy, in breadth-first order from the root.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.FlexibleHierarchyStructureRepresentation getFlexibleHierarchyStructure(String hierarchyId, Integer offset)`



## Parameters



- _hierarchyId_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      ID of the flexible hierarchy.

- _offset_

    - : Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)

      Number of nodes to skip from the root, in breadth-first order, before returning the next page of the outline. The value must be `0` or greater. To get the first page, specify null or `0`. To get the next page, specify the `nextOffset` value from the previous response. The default value is `0`.

## Return Value

Type: [`ConnectApi.FlexibleHierarchyStructureRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/output-classes/apex-connectapi-output-flexible-hierarchy-structure.md)

## Example

```nolang
public static void sample_getFlexibleHierarchyStructure() {
    ConnectApi.FlexibleHierarchyStructureRepresentation result =
        ConnectApi.FlexibleHierarchyConnect.getFlexibleHierarchyStructure(
            HIERARCHY_ID,
            0
        );

    System.debug('Structure Outline: ' + result.structureOutline);
    System.debug('Total Nodes: ' + result.pagination.totalNodes);
    System.debug('Returned Nodes: ' + result.pagination.returnedNodes);
    System.debug('Next Offset: ' + result.pagination.nextOffset);
    System.debug('Has More: ' + result.pagination.hasMore);
}
```
