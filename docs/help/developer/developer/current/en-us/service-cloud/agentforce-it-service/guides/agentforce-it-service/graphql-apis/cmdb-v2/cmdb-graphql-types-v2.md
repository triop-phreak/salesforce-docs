---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6376b6a796713b8f421b852777b0f40290d35be036ced2cafe12aa66275e458f
title: Operation Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/cmdb-v2/cmdb-graphql-types-v2.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-graphql-types-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a9138a782d59542cef5d8ff5f9a8ecc158e74ad3f20cfc029be122110e197f4
products:
  - Agentforce IT Service
---

# Operation Types

Learn more about the various Agentforce IT Service Configuration Management Database (CMDB) GraphQL API operations.

-   **[Delete Configuration Item](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/mutation-deleteci-v2.md)**  


    Delete a configuration item from the Configuration Management Database using its unique identifier.

-   **[Delete Configuration Item Relationship](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/mutation-deletecirelationship-v2.md)**  


    Submit an operation to delete relationships between configuration items (CIs). This is a synchronous request.

-   **[Get Configuration Item](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/query-cibyid-v2.md)**  


    Query a configuration item by its unique identifier. This operation returns detailed information for a single configuration item.

-   **[Get Configuration Item History](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/query-getcihistory-v2.md)**  


    Perform a paginated retrieval of the audit trail for a specific configuration item. Returns a list of changes, including field-level modifications, timestamps, and user information.

-   **[Get Configuration Item Relationship](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/query-getcirelationship-v2.md)**  


    Retrieves detailed information about all configuration item (CI) relationships by using the unique identifier of a CI record.

-   **[Get Configuration Item Tags](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/query-getalltags-v2.md)**  


    Retrieve Returns a paginated list of configuration item (CI) tags. Tags are of type `KEY_VALUE` (key and value) or` KEY_ONLY` (key only).

-   **[Get Components for Configuration Item](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/query-getcomponentsbyciid-v2.md)**  


    Retrieve child components of a specific type for a configuration item by its unique identifier.

-   **[Get Operation Status](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/query-getstatus-v2.md)**  


    Retrieve the status of a previously submitted asynchronous job. For example, `upsertCI` a bulk upsert operation. Use this query to check the progress and completion status of the asynchronous operations.

-   **[Search Configuration Items](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/query-searchci-v2.md)**  


    Perform a paginated search across configuration items with filtering and sorting options. Returns a list of configuration items that match the search criteria.

-   **[Search Component Configuration Items](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/query-searchcomponentci-v2.md)**  


    Perform a paginated search across component configuration items with filtering and sorting options. Returns a list of component configuration items that match the search criteria.

-   **[Update Configuration Item](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/mutation-updatecibyid-v2.md)**  


    Update one or more attributes of an existing configuration item specified by its unique identifier. Update a subset of attributes or all attributes in a single request.

-   **[Upsert Configuration Items](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/mutation-upsertci-v2.md)**  


    Submit a bulk operation to create or update one or more configuration items (CIs).

-   **[Upsert Configuration Item Relationship](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/mutation-upsertcirelationship-v2.md)**  


    Submit a bulk operation to create or update one or more relationships between configuration items.


