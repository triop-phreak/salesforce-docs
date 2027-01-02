---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 407fe59e62da73fa03f981a4e62cfc32b413d507c0e692e32afd1075080d392d
title: Edit and Validate Hierarchies
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/fsc-flexible-hierarchy-edit-apis.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-flexible-hierarchy-edit-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9bfaeeb981e03ee0b81409d37b5b5bef06313eabb449cf2d7b25d213094fba91
products:
  - Financial Services
---

# Edit and Validate Hierarchies

Use these resources to search for records that you can add as nodes, add nodes to and delete nodes from a flexible hierarchy, edit the reference relations of node relations, and validate multiple hierarchies asynchronously.

-   **[Flexible Hierarchy Records (GET)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-records.md)**  


    Search the org for records of a specified object type whose name matches your search text, scoped to the configuration of a relationship graph definition. Use this API to find any record that you can add as a node to a flexible hierarchy. Unlike the node search, this API searches all records of the specified object and works in orgs that have probabilistic encryption enabled on the name field.

-   **[Flexible Hierarchy Add Nodes (PATCH)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-add-nodes.md)**  


    Add new nodes and their parent-child relations to an existing flexible hierarchy.

-   **[Flexible Hierarchy Delete Nodes (PATCH)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-delete-nodes.md)**  


    Delete nodes from an existing flexible hierarchy.

-   **[Flexible Hierarchy Edit Node Relations (PATCH)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-edit-node-relations.md)**  


    Edit the reference relations of the node relations in a flexible hierarchy.

-   **[Flexible Hierarchy Bulk Validation (POST)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-bulk-validate.md)**  


    Validate multiple flexible hierarchies asynchronously by providing a list of IDs, applying filter criteria, or selecting all draft hierarchies.
