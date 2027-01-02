---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a55e6ddd7db5a7ed1d9c9ca5f53b17be8af0d65105ac6741dea31d0890c6265
title: Operation Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/graphql-types.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/graphql-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aca1c6f82256a707863a271e66b095f6e8b6ca093ae2c59773aedf6abe9f1040
products:
  - Agentforce IT Service
---

# Operation Types

Learn more about the various Agentforce IT Service Configuration Management Database (CMDB) GraphQL API operations.

-   **[Delete Configuration Item](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/mutation-deleteci.md)**  


    Delete a configuration item from the Configuration Management Database using its unique identifier.

-   **[Get Configuration Item Relationship](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/query-getcirelationship.md)**  


    Retrieves detailed information about all configuration item (CI) relationships by using the unique identifier of a CI record.

-   **[Delete Configuration Item Relationship](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/mutation-deletecirelationship.md)**  


    Submit an operation to delete relationships between configuration items (CIs). This is a synchronous request.

-   **[Get Components for Configuration Item](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/query-getcomponentsbyciid.md)**  


    Retrieve child components of a specific type for a configuration item by its unique identifier.

-   **[Get Configuration Item History](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/query-getcihistory.md)**  


    Perform a paginated retrieval of the audit trail for a specific configuration item. Returns a list of changes, including field-level modifications, timestamps, and user information.

-   **[Get Status of Operation](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/query-getstatus.md)**  


    Retrieve the status of a previously submitted asynchronous job. For example, `upsertCI` a bulk upsert operation. Use this query to check the progress and completion status of the asynchronous operations.

-   **[Get Configuration Item Tags](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/query-getalltags.md)**  


    Retrieve Returns a paginated list of configuration item (CI) tags. Tags can be of type `KEY_VALUE` (key and value) or`KEY_ONLY` (key only).

-   **[Query Configuration Item](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/query-cibyid.md)**  


    Query a configuration item by its unique identifier. This operation returns detailed information for a single configuration item.

-   **[Search Configuration Items](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/query-searchci.md)**  


    Perform a paginated search across configuration items with filtering and sorting options. Returns a list of configuration items that match the search criteria.

-   **[Search Components for Configuration Item](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/query-searchcomponentci.md)**  


    Perform a paginated search across configuration item components with filtering and sorting options. Returns a list of configuration items that match the search criteria.

-   **[Update Configuration Item](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/mutation-updatecibyid.md)**  


    Updates one or more attributes of an existing configuration item specified by its unique identifier. You can update a subset of attributes or all attributes in a single request.

-   **[Upsert Configuration Items](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/mutation-upsertci.md)**  


    Submit a bulk operation to create or update one or more configuration items (CIs). This is an asynchronous operation that returns a job ID, which you can use with the [`getStatus`](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/query-getstatus.md) query to check the operation progress.

-   **[Upsert Configuration Item Relationship](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/mutation-upsertcirelationship.md)**  


    Submit a bulk operation to create or update one or more relationships between configuration items. This is an asynchronous operation that returns a job ID, which you can use with the [`getStatus`](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/query-getstatus.md) query to check the operation progress.


