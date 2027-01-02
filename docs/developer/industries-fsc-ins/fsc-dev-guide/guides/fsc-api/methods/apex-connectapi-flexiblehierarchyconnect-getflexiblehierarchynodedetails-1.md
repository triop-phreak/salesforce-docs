---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a216f94ddebe2f6c82f9e4751586af9a79b57c4ca0052db1362f0a4bb1aff02e
title: getFlexibleHierarchyNodeDetails(hierarchyId, nodeId, offset, pageSize, sortField, sortOrder, context)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/methods/apex-connectapi-flexiblehierarchyconnect-getflexiblehierarchynodedetails-1.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-flexiblehierarchyconnect-getflexiblehierarchynodedetails-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 309b77006238cf1c0597de90d7b23e794a77c58a056ca21f53a8eb06813440c4
products:
  - Financial Services
---

# `getFlexibleHierarchyNodeDetails(hierarchyId, nodeId, offset, pageSize, sortField, sortOrder, context)`

Get the details of a node in a flexible hierarchy, including its child nodes, ancestor nodes, and the relations between them.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.FlexibleHierarchyNodeDetailsRepresentation getFlexibleHierarchyNodeDetails(String hierarchyId, String nodeId, Integer offset, Integer pageSize, String sortField, String sortOrder, String context)`



## Parameters





- _hierarchyId_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      ID of the flexible hierarchy to get the node details for.

- _nodeId_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      ID of the flexible hierarchy node to center on. If you specify null, the hierarchy's root node is used.

- _offset_

    - : Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)

      Number of child nodes to skip before returning results. The minimum value is `0`. The default value is `0`. Specify null to use the default value.

- _pageSize_

    - : Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)

      Maximum number of child nodes to return on a page. The minimum value is `1`. The default value is `20`. Specify null to use the default value.

- _sortField_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      Field to sort the child nodes by. Specify null to use the default value.

- _sortOrder_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      Order of sorting the child nodes. Valid values are: `asc` and `desc`. The default value is `asc`. Specify null to use the default value.

- _context_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      Viewer context that determines which fields are returned. Valid values are: `graph` and `grid`. The default value is `graph`. Specify null to use the default value.

## Return Value

Type: [`ConnectApi.FlexibleHierarchyNodeDetailsRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/output-classes/apex-connectapi-output-flexible-hierarchy-node-details.md)

## Example


```nolang
public static void sample_getFlexibleHierarchyNodeDetails() {
    // Get root node details (nodeId = null).
    ConnectApi.FlexibleHierarchyNodeDetailsRepresentation root =
        ConnectApi.FlexibleHierarchyConnect.getFlexibleHierarchyNodeDetails(
            HIERARCHY_ID,
            null,       // Root node
            0,          // Offset
            20,         // Page size
            null,       // Sort field
            'asc',      // Sort order: asc | desc
            'graph'     // Context: graph | grid
        );

    System.debug('Root Context Node: ' + root.contextNode);
    System.debug('Root Child Node Count: ' +
        (root.childNodes == null ? 0 : root.childNodes.size()));
    System.debug('Root Path to Root: ' + root.pathToRoot);

    // Get details for a specific child node.
    ConnectApi.FlexibleHierarchyNodeDetailsRepresentation child =
        ConnectApi.FlexibleHierarchyConnect.getFlexibleHierarchyNodeDetails(
            HIERARCHY_ID,
            CHILD_NODE_ID,
            0,
            20,
            null,
            'asc',
            'graph'
        );

    System.debug('Child Context Node: ' + child.contextNode);
    System.debug('Child Path to Root: ' + child.pathToRoot);
    System.debug('Child Node Count: ' +
        (child.childNodes == null ? 0 : child.childNodes.size()));
}
```
