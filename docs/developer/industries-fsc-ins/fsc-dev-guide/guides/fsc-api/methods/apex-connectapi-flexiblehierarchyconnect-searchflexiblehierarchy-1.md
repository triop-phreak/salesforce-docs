---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cc864be20095a7812f419688354765de61baa849c5197fe75be597d76fbde4f
title: searchFlexibleHierarchy(hierarchyId, searchQuery, entityType)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/methods/apex-connectapi-flexiblehierarchyconnect-searchflexiblehierarchy-1.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-flexiblehierarchyconnect-searchflexiblehierarchy-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81b1221a292bd110257c33560e842d5e0410d71bdc3d213f1614bfa762a8f583
products:
  - Financial Services
---

# `searchFlexibleHierarchy(hierarchyId, searchQuery, entityType)`

Search the nodes in a flexible hierarchy to find the nodes by the name of their reference record, filtered by object type.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.FlexibleHierarchySearchRepresentation searchFlexibleHierarchy(String hierarchyId, String searchQuery, String entityType)`




## Parameters

- _hierarchyId_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      ID of the flexible hierarchy to search within.

- _searchQuery_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      Text to search in the name of the reference records of the flexible hierarchy nodes.

- _entityType_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      API name of the object whose nodes to search.

## Return Value

Type: [`ConnectApi.FlexibleHierarchySearchRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/output-classes/apex-connectapi-output-flexible-hierarchy-search.md)

## Example


```nolang
public static void sample_searchFlexibleHierarchy() {
    ConnectApi.FlexibleHierarchySearchRepresentation result =
        ConnectApi.FlexibleHierarchyConnect.searchFlexibleHierarchy(
            HIERARCHY_ID,
            'AS-DACH',
            'Account'
        );

    System.debug('Status Code: ' + result.responseStatus.statusCode);
    System.debug('Message: ' + result.responseStatus.message);

    if (result.matchingNodes != null) {
        System.debug('Match Count: ' + result.matchingNodes.size());

        for (ConnectApi.FlexibleHierarchySearchNodeRepresentation node : result.matchingNodes) {
            System.debug('Node ID: ' + node.nodeId);
            System.debug('Reference Record: ' + node.referenceRecord);
        }
    } else {
        System.debug('Match Count: 0');
    }
}
```
