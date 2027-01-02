---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa9b76018213b201ca586bf0047f5d3b68b09995ef64ed9ab27d53101fd3a5a3
title: Configuration Management Database GraphQL V2 API (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/cmdb-v2/graphql-api-cmdb-it-service-canonical-v2.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/graphql-api-cmdb-it-service-canonical-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c219f1d7f2e2eb0fef9d85f62b2cdc4313d5627b805c9038a35c8fd330eec9b
products:
  - Agentforce IT Service
---

# Configuration Management Database GraphQL V2 API (POST)

Access and manage configuration items (CI) in the Agentforce IT Service Configuration Management Database (CMDB). Execute operations Create, Read, and Update on IT assets. Use this API to query, search, and manage Configuration Items (CIs).

-   Fetch only the specific fields you need (for example, just the Operating System of a server), reducing payload size and improving response latency.
-   Perform queries, searches, and mutations (updates) through a unified interface, eliminating the need to manage multiple endpoints.
-   Programmatically discover the types, fields, and operations available in your specific CMDB instance, enabling dynamic query construction and better tooling support.

## Authorization

Authenticate to the CMDB GraphQL API using one of the following methods:

-   [Authorization: Integration User](https://developer.salesforce.com/docs/service/agentforce-it-service/graphql-api-authentication.md) — Set up an Integration User and Connected App, then exchange your client credentials for a Bearer token.
-   [Authorization: User Sign-In](https://developer.salesforce.com/docs/service/agentforce-it-service/graphql-api-authentication-user-interactive-oauth.md) — Use the Authorization Code flow as a signed-in user to receive an authorization code, then exchange it for a Bearer token.

## GraphQL CMDB Endpoint

All requests to the Agentforce IT Service CMDB GraphQL API must be sent as POST requests to the following endpoint:

```nolang
https://api.salesforce.com/service/itsm/v2/cmdb/graphql
```

Example cURL request:

```nolang
curl --location 'https://api.salesforce.com/service/itsm/v2/cmdb/graphql' \
  --header 'Content-Type: application/json' \
  --header 'Authorization: Bearer <Bearer_Token>' \
  --data '{
    "query": "query GetConfigurationItemById { getConfigurationItemById(id: \"100\") { SD_Ac SD_IpAd SD_OpSy SD_SeNu SD_St createdOn id lastModifiedOn } }"
    }'
```

**Available version:** 67.0

**HTTP method:** POST

## Configuration Items Types and Attributes

Learn more about the developer names of out-of-the-box (OOTB) Configuration Item (CI) types and attributes that are available in the Salesforce CMDB. To retrieve the developer names for both default and custom types and attributes programmatically, you can query the standard Salesforce objects:

-   Configuration Item Types: Query the [CnfgItemTypeDef](https://developer.salesforce.com/docs/service/tooling-apis/tooling-api-objects-cnfgitemtypedef.md) object to retrieve developer names for configuration item types.
-   Configuration Item Attributes: Query the [CnfgItemAttrDef](https://developer.salesforce.com/docs/service/tooling-apis/tooling-api-objects-cnfgitemattrdef.md) object to retrieve developer names for configuration item attributes.
-   Configuration Item Relationship Types: Query the [CnfgMgmtRelationTypeDef](https://developer.salesforce.com/docs/service/tooling-apis/tooling-api-objects-cnfgmgmtrelationtypedef.md) object to retrieve developer names for configuration item relationship types.

## Operation types

Query, Mutation

**Query: `getConfigurationItemById`**

Fetches detailed information for a single configuration item using its unique identifier. See [Get Configuration Item](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/query-cibyid-v2.md#get-configuration-item) for request and response details.

**Query: `getCnfgItemRelationships`**

Retrieves detailed information about all configuration item (CI) relationships by using the unique identifier of a configuration item record. See [Get Configuration Item Relationship](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/query-getcirelationship-v2.md) for request and response details.

**Query: `searchConfigurationItems`**

Performs a paginated search across configuration items with filtering and sorting options. See [Search Configuration Items](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/query-searchci-v2.md#search-configuration-items) for request and response details.

**Query: `searchComponentCnfgItems`**

Performs a paginated search across components for configuration items with filtering and sorting options. See [Search Component Configuration Items](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/query-searchcomponentci-v2.md#search-component-configuration-items) for request and response details.

**Query: `getComponentsByCnfgItemId`**

Retrieves a paginated list of child components of a specific type for a configuration item by its unique identifier. See [Get Components for Configuration Item](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/query-getcomponentsbyciid-v2.md#get-components-for-configuration-item) for request and response details.

**Query: `getConfigurationItemHistory`**

Perform a paginated retrieval of the audit trail for a specific configuration item. Returns a list of changes, including field-level modifications, timestamps, and user information. See [Get Configuration Item History](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/query-getcihistory-v2.md) for request and response details.

**Query: `getOperationStatus`**

Retrieves the status of a previously submitted asynchronous job. See [Get Operation Status](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/query-getstatus-v2.md#get-operation-status) for request and response details.

**Query: `getAllConfigurationItemTags`**

Perform a paginated retrieval of configuration item (CI) tags. See [Get Configuration Item Tags](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/query-getalltags-v2.md) for request and response details.

**Mutation: `updateConfigurationItemById`**

Updates either partial or all attributes of an existing configuration item specified by its unique identifier. See [Update Configuration Item](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/mutation-updatecibyid-v2.md#update-configuration-item) for request and response details.

**Mutation: `upsertConfigurationItems`**

Submits a bulk operation to create or update one or more configuration items as an asynchronous job. See [Upsert Configuration Items](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/mutation-upsertci-v2.md#upsert-configuration-items) for request and response details.

**Mutation: `upsertCnfgItemRelationships`**

Submits a bulk operation to create or update one or more relationships between configuration items as an asynchronous job. See [Upsert Configuration Item Relationship](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/mutation-upsertcirelationship-v2.md#upsert-configuration-item-relationship) for request and response details.

**Mutation: `deleteConfigurationItem`**

Deletes a configuration item by its unique identifier. See [Delete Configuration Item](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/mutation-deleteci-v2.md#delete-configuration-item) for request and response details.

**Mutation: `deleteCnfgItemRelationship`**

Submit an operation to delete relationships between configuration items (CIs). This is a synchronous request. See [Delete Configuration Item Relationship](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations-v2/mutation-deletecirelationship-v2.md) for request and response details.

-   **[Operation Types](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-graphql-types-v2.md)**  


    Learn more about the various Agentforce IT Service Configuration Management Database (CMDB) GraphQL API operations.


