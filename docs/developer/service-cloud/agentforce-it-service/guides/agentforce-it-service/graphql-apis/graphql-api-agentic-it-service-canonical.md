---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad9ed99bcdb1ed484937fba36b3784f5c024f7553a83ae305596bed0313df075
title: Configuration Management Database GraphQL V1 API (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/graphql-api-agentic-it-service-canonical.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/graphql-api-agentic-it-service-canonical.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a2f1ae857bb1fcb32f389b0ee3d0dfc2836ff495f5370d63c6073271dee111f
products:
  - Agentforce IT Service
---

# Configuration Management Database GraphQL V1 API (POST)

Access and manage configuration items (CI) in the Agentforce IT Service Configuration Management Database (CMDB). Execute operations Create, Read, and Update on IT assets. Use this API to query, search, and manage Configuration Items (CIs).

- Fetch only the specific fields you need (for example, just the Operating System of a server), reducing payload size and improving response latency.
- Perform queries, searches, and mutations (updates) through a unified interface, eliminating the need to manage multiple endpoints.
- Programmatically discover the types, fields, and operations available in your specific CMDB instance, enabling dynamic query construction and better tooling support.

**note:** The Configuration Management Database GraphQL V1 API supports introspection queries. Standard schema introspection for developer tools such as Postman remains supported, while deeply nested cyclic introspection queries are restricted to protect API stability and performance.

## Authorization

Authenticate to the CMDB GraphQL API using one of the following methods:

- [Authorization: Integration User](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/graphql-api-authentication.md) — Set up an Integration User and Connected App, then exchange your client credentials for a Bearer token.
- [Authorization: User Sign-In](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/graphql-api-authentication-user-interactive-oauth.md) — Use the Authorization Code flow as a signed-in user to receive an authorization code, then exchange it for a Bearer token.

## GraphQL CMDB Endpoint

All requests to the Agentforce IT Service CMDB GraphQL API must be sent as POST requests to the following endpoint:

```nolang
https://api.salesforce.com/service/itsm/v1/cmdb/graphql
```

Example cURL request:

```nolang
curl --location 'https://api.salesforce.com/service/itsm/v1/cmdb/graphql' \
  --header 'Content-Type: application/json' \
  --header 'Authorization: Bearer <Bearer_Token>' \
  --data '{
    "query": "query CiById { ciById(id: \"100\") { SD_Ac SD_IpAd SD_OpSy SD_SeNu SD_St createdOn id lastModifiedOn } }"
    }'
```

**Available version:** 66.0

**note:** GraphQL API V2 is available in API version 67.0 and later. V2 includes the latest enhancements. We recommend using V2 for new integrations and migrating existing integrations to take advantage of the latest capabilities. See [Configuration Management Database GraphQL V1 API (POST)](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-v2/graphql-api-cmdb-it-service-canonical-v2.md).

**HTTP method:** POST

## CI Types and Attributes

Learn more about the developer names of out-of-the-box (OOTB) Configuration Item (CI) types and attributes that are available in the Salesforce CMDB. To retrieve the developer names for both default and custom types and attributes programmatically, you can query the standard Salesforce objects:

- Configuration Item Types: Query the [CnfgItemTypeDef](https://developer.salesforce.com/docs/service/agentforce-it-service/tooling-apis/tooling-api-objects-cnfgitemtypedef.md) object to retrieve developer names for CI types.
- Configuration Item Attributes: Query the [CnfgItemAttrDef](https://developer.salesforce.com/docs/service/agentforce-it-service/tooling-apis/tooling-api-objects-cnfgitemattrdef.md) object to retrieve developer names for CI attributes.
- Configuration Item Relationship Types: Query the [CnfgMgmtRelationTypeDef](https://developer.salesforce.com/docs/service/agentforce-it-service/tooling-apis/tooling-api-objects-cnfgmgmtrelationtypedef.md) object to retrieve developer names for CI relationship types.

## Operation types

Query, Mutation

**Query: `ciById`**

Fetches detailed information for a single configuration item using its unique identifier. See [Query Configuration Item](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/query-cibyid.md#query-configuration-item) for request and response details.

**Query: `searchCI`**

Performs a paginated search across configuration items with filtering and sorting options. See [Search Configuration Items](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/query-searchci.md#search-configuration-items) for request and response details.

**Mutation: `upsertCI`**

Submits a bulk operation to create or update one or more configuration items as an asynchronous job. See [Upsert Configuration Items](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/mutation-upsertci.md#upsert-configuration-items) for request and response details.

**Mutation: `updateCIById`**

Updates either partial or all attributes of an existing configuration item specified by its unique identifier. See [Update Configuration Item](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/mutation-updatecibyid.md#update-configuration-item) for request and response details.

**Mutation: `deleteCI`**

Deletes a configuration item by its unique identifier. See [Delete Configuration Item](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/mutation-deleteci.md#delete-configuration-item) for request and response details.

**Query: `getCIRelationship`**

Retrieves detailed information about all configuration item (CI) relationships by using the unique identifier of a CI record. See [Get Configuration Item Relationship](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/query-getcirelationship.md) for request and response details.

**Mutation: `upsertCIRelationship`**

Submits a bulk operation to create or update one or more relationships between configuration items as an asynchronous job. See [Upsert Configuration Item Relationship](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/mutation-upsertcirelationship.md#upsert-configuration-item-relationship) for request and response details.

**Mutation: `deleteCIRelationship`**

Submit an operation to delete relationships between configuration items (CIs). This is a synchronous request. See [Delete Configuration Item Relationship](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/mutation-deletecirelationship.md) for request and response details.

**Query: `getComponentsByCiId`**

Retrieves a paginated list of child components of a specific type for a configuration item by its unique identifier. See [Get Components for Configuration Item](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/query-getcomponentsbyciid.md#get-components-for-configuration-item) for request and response details.

**Query: `getCIHistory`**

Perform a paginated retrieval of the audit trail for a specific configuration item. Returns a list of changes, including field-level modifications, timestamps, and user information. See [Get Configuration Item History](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/query-getcihistory.md) for request and response details.

**Query: `getStatus`**

Retrieves the status of a previously submitted asynchronous job. See [Get Status of Operation](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/query-getstatus.md#get-status-of-operation) for request and response details.

**Query: `searchComponentCI`**

Performs a paginated search across components for configuration items with filtering and sorting options. See [Search Components for Configuration Item](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/query-searchcomponentci.md#search-components-for-configuration-item) for request and response details.

**Query: `getAllTags`**

Perform a paginated retrieval of configuration item (CI) tags. See [Get Configuration Item Tags](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/operations/query-getalltags.md) for request and response details.

- **[Operation Types](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/graphql-types.md)**


    Learn more about the various Agentforce IT Service Configuration Management Database (CMDB) GraphQL API operations.

**See Also**

- [GraphQL API Developer Guide](https://developer.salesforce.com/docs/platform/graphql/references/graphql?meta=Summary)
- [Get Started with GraphQL API](https://developer.salesforce.com/docs/platform/graphql/guide/graphql-about.html)
- [Agentforce IT Service Help](https://help.salesforce.com/s/articleView?id=service.it_srvcs_parent.htm)
