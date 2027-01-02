---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d75dd5ebc307ba220519897ef203e95767473b526caf2228c63aa273ab44774
title: addNodes(hierarchyId, flexibleHierarchyAddNodesInputRepresentation)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/methods/apex-connectapi-flexiblehierarchyconnect-addnodes-1.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-flexiblehierarchyconnect-addnodes-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4cff9da7344e18817f022e04c2dda17a798f396d96e3a81103abb2c92c16b0ac
products:
  - Financial Services
---

# `addNodes(hierarchyId, flexibleHierarchyAddNodesInputRepresentation)`

Add new nodes and their parent-child relations to an existing flexible hierarchy.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.FlexibleHierarchyAddNodesRepresentation addNodes(String hierarchyId, ConnectApi.FlexibleHierarchyAddNodesInputRepresentation flexibleHierarchyAddNodesInputRepresentation)`



## Parameters

- _hierarchyId_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      ID of the flexible hierarchy to which you want to add new nodes.

- _flexibleHierarchyAddNodesInputRepresentation_

    - : Type: [`ConnectApi.FlexibleHierarchyAddNodesInputRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/input-classes/apex-connectapi-input-flexible-hierarchy-add-nodes.md)

      Details of the nodes and relations to add to the flexible hierarchy.

## Return Value

Type: [`ConnectApi.FlexibleHierarchyAddNodesRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/output-classes/apex-connectapi-output-flexible-hierarchy-add-nodes.md)

## Example




```nolang
public static String sample_addNodes() {
    // Create a temporary Account to add to the hierarchy.
    Account tempAccount = new Account(
        Name = 'FH Apex Sample Temp ' + Datetime.now().getTime()
    );
    insert tempAccount;

    // Define the node to add.
    ConnectApi.FlexibleHierarchyNodeInputRepresentation node =
        new ConnectApi.FlexibleHierarchyNodeInputRepresentation();
    node.referenceRecordId = tempAccount.Id;
    node.referenceRecordObject = 'Account';

    // Define the parent-child relationship using reference record IDs.
    ConnectApi.FlexibleHierarchyRelationInputRepresentation relation =
        new ConnectApi.FlexibleHierarchyRelationInputRepresentation();
    relation.predecessorId = ROOT_ACCOUNT_ID;
    relation.successorId = tempAccount.Id;

    // Optionally, specify business-context relationship details.
    // Set both properties or leave both unset.
    // relation.relationId = '...';
    // relation.relatedRecordObject = 'AccountAccountRelation';

    // Build the request.
    ConnectApi.FlexibleHierarchyAddNodesInputRepresentation input =
        new ConnectApi.FlexibleHierarchyAddNodesInputRepresentation();
    input.nodes = new List<ConnectApi.FlexibleHierarchyNodeInputRepresentation>{ node };
    input.relations =
        new List<ConnectApi.FlexibleHierarchyRelationInputRepresentation>{ relation };

    // Add the node and its relationship to the hierarchy.
    ConnectApi.FlexibleHierarchyAddNodesRepresentation result =
        ConnectApi.FlexibleHierarchyConnect.addNodes(HIERARCHY_ID, input);

    System.debug('Status Code: ' + result.responseStatus.statusCode);
    System.debug('Message: ' + result.responseStatus.message);
    System.debug('Nodes Added: ' + result.nodesAdded);
    System.debug('Relations Added: ' + result.relationsAdded);
    System.debug('Temporary Account ID: ' + tempAccount.Id);

    // Retrieve the ID of the newly created hierarchy node.
    String newNodeId =
        (result.nodesAdded != null && !result.nodesAdded.isEmpty())
            ? result.nodesAdded[0].nodeId
            : null;

    System.debug('New Node ID: ' + newNodeId);
    System.debug('Pass this node ID to sample_deleteNodes() to remove the node.');

    return newNodeId;
}
```
