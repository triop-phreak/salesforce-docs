---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 422590bebc7d5f37b9ef153309adc63402bfde8692aca3cf1505f2481b66dd1b
title: deleteNodes(hierarchyId, deleteFlexibleHierarchyNodesInputRepresentation)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/methods/apex-connectapi-flexiblehierarchyconnect-deletenodes-1.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-flexiblehierarchyconnect-deletenodes-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 551a4cd4ddc62578b7c6b484f3e0a45059cdb2afd76a5735f0feee68ac4593e4
products:
  - Financial Services
---

# `deleteNodes(hierarchyId, deleteFlexibleHierarchyNodesInputRepresentation)`

Delete nodes from an existing flexible hierarchy.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.DeleteFlexibleHierarchyNodesRepresentation deleteNodes(String hierarchyId, ConnectApi.DeleteFlexibleHierarchyNodesInputRepresentation deleteFlexibleHierarchyNodesInputRepresentation)`



## Parameters

- _hierarchyId_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      ID of the flexible hierarchy from which you want to delete nodes.

- _deleteFlexibleHierarchyNodesInputRepresentation_

    - : Type: [`ConnectApi.DeleteFlexibleHierarchyNodesInputRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/input-classes/apex-connectapi-input-delete-flexible-hierarchy-nodes.md)

      Details of the nodes to delete from the flexible hierarchy.

## Return Value

Type: [`ConnectApi.DeleteFlexibleHierarchyNodesRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/output-classes/apex-connectapi-output-delete-flexible-hierarchy-nodes.md)

## Example




```nolang
public static void sample_deleteNodes(String nodeIdToDelete) {
        ConnectApi.DeleteFlexibleHierarchyNodesInputRepresentation input =
            new ConnectApi.DeleteFlexibleHierarchyNodesInputRepresentation();
        input.nodeIds = new List<String>{ nodeIdToDelete };

        ConnectApi.DeleteFlexibleHierarchyNodesRepresentation result =
            ConnectApi.FlexibleHierarchyConnect.deleteNodes(HIERARCHY_ID, input);

        System.debug('statusCode=' + result.responseStatus.statusCode);
        System.debug('message=' + result.responseStatus.message);
    }
    
    public static void sample_addNodes_then_deleteNodes() {
        String newNodeId = sample_addNodes();
        if (String.isNotBlank(newNodeId)) {
            sample_deleteNodes(newNodeId);
        }
        // Clean up temp Accounts left by sample_addNodes
        delete [SELECT Id FROM Account WHERE Name LIKE 'FH Apex Sample Temp%' LIMIT 10];
    }
```
