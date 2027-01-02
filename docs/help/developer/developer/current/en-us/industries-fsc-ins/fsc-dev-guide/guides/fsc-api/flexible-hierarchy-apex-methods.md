---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f95326f6ea3eaac5d95077855d71ed3c42d5131e0f13c35d72eeeb8a66624082
title: Flexible Hierarchy Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/flexible-hierarchy-apex-methods.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/flexible-hierarchy-apex-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbef362989324d09b357a322ca9e6a3e321892340de9378fb1dd63b2b1178366
products:
  - Financial Services
---

# Flexible Hierarchy Methods

These are `﻿FlexibleHierarchyConnect` methods for Financial Services Cloud.

-   **[addNodes(hierarchyId, flexibleHierarchyAddNodesInputRepresentation)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/methods/apex-connectapi-flexiblehierarchyconnect-addnodes-1.md)**  


    Add new nodes and their parent-child relations to an existing flexible hierarchy.

-   **[deleteNodes(hierarchyId, deleteFlexibleHierarchyNodesInputRepresentation)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/methods/apex-connectapi-flexiblehierarchyconnect-deletenodes-1.md)**  


    Delete nodes from an existing flexible hierarchy.

-   **[getFlexibleHierarchyConfig(hierarchyId, context)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/methods/apex-connectapi-flexiblehierarchyconnect-getflexiblehierarchyconfig-1.md)**  


    Get the configuration of a flexible hierarchy, including the objects and their display fields, relationships, and summary rollups.

-   **[getFlexibleHierarchyNodeDetails(hierarchyId, nodeId, offset, pageSize, sortField, sortOrder, context)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/methods/apex-connectapi-flexiblehierarchyconnect-getflexiblehierarchynodedetails-1.md)**  


    Get the details of a node in a flexible hierarchy, including its child nodes, ancestor nodes, and the relations between them.

-   **[getFlexibleHierarchySummaryRollupDetails(hierarchyId, nodeMeasureType, offset)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/methods/apex-connectapi-flexiblehierarchyconnect-getsummaryrollupdetails-1.md)**  


    Get paginated summary rollup records for a flexible hierarchy and a rollup type.

-   **[searchFlexibleHierarchy(hierarchyId, searchQuery, entityType)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/methods/apex-connectapi-flexiblehierarchyconnect-searchflexiblehierarchy-1.md)**  


    Search the nodes in a flexible hierarchy to find the nodes by the name of their reference record, filtered by object type.

-   **[validateFlexibleHierarchiesBulk(flexibleHierarchyBulkValidationInputRepresentation)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/methods/apex-connectapi-flexiblehierarchyconnect-validateflexiblehierarchiesbulk-1.md)**  


    Validate multiple flexible hierarchies asynchronously by providing a list of IDs, applying filter criteria, or selecting all draft hierarchies.


