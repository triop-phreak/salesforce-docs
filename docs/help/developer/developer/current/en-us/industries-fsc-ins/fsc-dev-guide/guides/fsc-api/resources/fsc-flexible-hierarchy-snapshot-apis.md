---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92152dbf74b6d8cf914debe8b9cedfb34e3bd23753dce124a85fa36f95260c87
title: Get Hierarchy Snapshots
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/fsc-flexible-hierarchy-snapshot-apis.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-flexible-hierarchy-snapshot-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dccc448353073aae37a0d84435f70d9f848e6cc3db1cc5e8bbc054526ee3c1f6
products:
  - Financial Services
---

# Get Hierarchy Snapshots

Use these resources to get the snapshots of a flexible hierarchy, get a specific snapshot version with its captured nodes and relationships, and search the nodes in a snapshot version.

-   **[Flexible Hierarchy Snapshots (GET)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-snapshots.md)**  


    Get a paginated list of snapshots for a specific flexible hierarchy. Each snapshot represents the hierarchy's structure as it existed when it was captured, and includes metadata such as the captured date, version number, and node count.

-   **[Flexible Hierarchy Snapshot by Version (GET)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-snapshot.md)**  


    Get a single snapshot version of a flexible hierarchy, including its captured nodes and relationships. Use this API to load the full tree for a specific version selected from the snapshot history.

-   **[Flexible Hierarchy Snapshot Search (GET)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-snapshot-search.md)**  


    Search the nodes in a specific flexible hierarchy snapshot version to find the nodes by display name, optionally filtered by object type.
