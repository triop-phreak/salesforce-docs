---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27548ee6591c640da14e929fae138ee3c05ffb2dcb570b56c0d22b558fd1127c
title: API Catalog Connect REST API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/api-catalog/api-catalog-connectapi/references/generated-api-specs/api-catalog-connectapi.md
canonical_url: https://developer.salesforce.com/docs/platform/api-catalog-connectapi/references/api-catalog-connectapi
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ed59a1c3319e09314e37cd87ef6fe94dc6161086bff1ba52403c041a5dbb40d
products:
  - Salesforce Platform
---
API Catalog Connect REST API

# API Catalog Connect REST API

Salesforce Connect API

**Version:** v69.0

## Servers

*   `/services/data/v69.0`

## Operations

### GET getSources

`GET /api-catalog/sources`

Operation ID: `getSources`.

The resource for getting API sources.

Gets all the API sources.

#### Responses

*   **200** A collection of API sources.
    
    Media type: `application/json`. Schema: `ApiSourceCollectionRepresentation`.
    
*   **401** Unauthorized.
*   **403** Forbidden.
*   **500** Internal server error.

### GET getApis

`GET /api-catalog/apis`

Operation ID: `getApis`.

The resource for getting APIs.

Gets all the APIs.

#### Parameters

*   `source` (query, string) The source of the APIs to be retrieved.
*   `schemaType` (query, string) The schema type of the APIs to be retrieved. Supported values are REST and MCP.  
    Allowed values: `REST`, `MCP`.

#### Responses

*   **200** A collection of APIs.
    
    Media type: `application/json`. Schema: `ApiCollectionRepresentation`.
    
*   **400** Invalid source ID or schema type supplied.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **500** Internal server error.

### GET getApi

`GET /api-catalog/sources/{sourceId}/apis/{apiId}`

Operation ID: `getApi`.

The resource for getting a specific API.

Gets an API.

#### Parameters

*   `sourceId` (path, string, required) The ID of the source of the API.
*   `apiId` (path, string, required) The ID of the API.

#### Responses

*   **200** The API.
    
    Media type: `application/json`. Schema: `ApiOutputRepresentation`.
    
*   **400** Invalid source ID or API ID supplied.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** API not found.
*   **500** Internal server error.

### GET getRestApis

`GET /api-catalog/rest-apis`

Operation ID: `getRestApis`.

The resource for getting REST APIs across all catalog sources.

Gets all the REST APIs.

#### Parameters

*   `source` (query, string) The source of the REST APIs to be retrieved, as a Source enum name such as ANYPOINT or HEROKU. Invalid or unsupported values return 400.

#### Responses

*   **200** A collection of REST APIs.
    
    Media type: `application/json`. Schema: `RestApiCollectionRepresentation`.
    
*   **400** Invalid or unsupported source supplied.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **500** Internal server error.

### GET getRestApi

`GET /api-catalog/rest-apis/{id}`

Operation ID: `getRestApi`.

The resource for getting or deleting a specific REST API.

Gets a REST API.

#### Parameters

*   `id` (path, string, required) The serialized REST API identifier as returned by getRestApis.

#### Responses

*   **200** The REST API.
    
    Media type: `application/json`. Schema: `RestApiOutputRepresentation`.
    
*   **400** Invalid REST API id.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** REST API not found or unsupported source.
*   **500** Internal server error.

### DELETE deleteRestApi

`DELETE /api-catalog/rest-apis/{id}`

Operation ID: `deleteRestApi`.

The resource for getting or deleting a specific REST API.

Deletes a REST API and all its versions, including their registrations. Supported only for APIs of the ANYPOINT, HEROKU, APEX\_REST, AURA\_ENABLED, EXTERNAL\_SERVICE and COMMERCE sources. NAMED\_QUERY APIs must be deleted from Setup, and any other source returns 400. The operation is not idempotent, a second call returns 404. An API that is in use (for example by an agent action) cannot be deleted (409).

#### Parameters

*   `id` (path, string, required) The serialized REST API identifier as returned by getRestApis.

#### Responses

*   **204** Deleted.
*   **400** Invalid REST API id, or source that does not support deletion (NAMED\_QUERY and others).
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** REST API not found, unsupported source, or disabled source.
*   **409** The REST API is in use (for example by an agent action) and cannot be deleted.
*   **500** Internal server error.

### GET getRestApiVersions

`GET /api-catalog/rest-apis/{id}/versions`

Operation ID: `getRestApiVersions`.

Gets the versions of a REST API.

Gets the versions of a REST API.

#### Parameters

*   `id` (path, string, required) The serialized REST API identifier as returned by getRestApis.

#### Responses

*   **200** The versions of the REST API.
    
    Media type: `application/json`. Schema: `RestApiVersionCollectionRepresentation`.
    
*   **400** Invalid REST API id.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** REST API not found or unsupported source.
*   **500** Internal server error.

### GET getRestApiVersion

`GET /api-catalog/rest-apis/{id}/versions/{versionId}`

Operation ID: `getRestApiVersion`.

The resource for getting or deleting a version of a REST API.

Gets a version of a REST API.

#### Parameters

*   `id` (path, string, required) The serialized REST API identifier as returned by getRestApis.
*   `versionId` (path, string, required) The ID of the API version, as returned by getRestApiVersions.

#### Responses

*   **200** The REST API version.
    
    Media type: `application/json`. Schema: `RestApiVersionOutputRepresentation`.
    
*   **400** Invalid REST API id.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** REST API or version not found, unsupported source, or version not part of this REST API.
*   **500** Internal server error.

### DELETE deleteRestApiVersion

`DELETE /api-catalog/rest-apis/{id}/versions/{versionId}`

Operation ID: `deleteRestApiVersion`.

The resource for getting or deleting a version of a REST API.

Deletes a version of a REST API and its registration. Supported only for APIs of the ANYPOINT, HEROKU, APEX\_REST, AURA\_ENABLED, EXTERNAL\_SERVICE and COMMERCE sources. NAMED\_QUERY APIs must be deleted from Setup, and any other source returns 400. The operation is not idempotent, a second call returns 404. A version that is in use (for example by an agent action) cannot be deleted (409).

#### Parameters

*   `id` (path, string, required) The serialized REST API identifier as returned by getRestApis.
*   `versionId` (path, string, required) The ID of the API version, as returned by getRestApiVersions.

#### Responses

*   **204** Deleted.
*   **400** Invalid REST API id, or source that does not support deletion (NAMED\_QUERY and others).
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** REST API or version not found, unsupported source, or version not part of this REST API.
*   **409** The REST API version is in use (for example by an agent action) and cannot be deleted.
*   **500** Internal server error.

### GET getRestApiVersionOperations

`GET /api-catalog/rest-apis/{id}/versions/{versionId}/operations`

Operation ID: `getRestApiVersionOperations`.

Gets the operations of a REST API version.

Gets the operations of a REST API version.

#### Parameters

*   `id` (path, string, required) The serialized REST API identifier as returned by getRestApis.
*   `versionId` (path, string, required) The ID of the API version, as returned by getRestApiVersions.

#### Responses

*   **200** A collection of REST API version operations.
    
    Media type: `application/json`. Schema: `ApiVersionOperationCollectionRepresentation`.
    
*   **400** Invalid REST API id.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** REST API or version not found, unsupported source, or version not part of this REST API.
*   **500** Internal server error.

### GET getRestApiVersionConnections

`GET /api-catalog/rest-apis/{id}/versions/{versionId}/connections`

Operation ID: `getRestApiVersionConnections`.

The resource for listing the connections of an API version.

Gets the connections of an API version. The full result is returned in one page. Sources without connections return an empty list.

#### Parameters

*   `id` (path, string, required) The serialized REST API identifier as returned by getRestApis.
*   `versionId` (path, string, required) The ID of the API version, as returned by getRestApiVersions.

#### Responses

*   **200** A collection of API version connections.
    
    Media type: `application/json`. Schema: `ApiVersionConnectionCollectionRepresentation`.
    
*   **400** Invalid REST API id.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** REST API or version not found, unsupported source, or version not part of this REST API.
*   **500** Internal server error.

### GET getRestApiVersionConnection

`GET /api-catalog/rest-apis/{id}/versions/{versionId}/connections/{connectionId}`

Operation ID: `getRestApiVersionConnection`.

The resource for getting a specific connection of an API version.

Gets a connection of an API version.

#### Parameters

*   `id` (path, string, required) The serialized REST API identifier as returned by getRestApis.
*   `versionId` (path, string, required) The ID of the API version, as returned by getRestApiVersions.
*   `connectionId` (path, string, required) The ID of the connection.

#### Responses

*   **200** The API version connection.
    
    Media type: `application/json`. Schema: `ApiVersionConnectionRepresentation`.
    
*   **400** Invalid REST API id.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** REST API, version or connection not found, unsupported source, or version not part of this REST API.
*   **500** Internal server error.

### DELETE deleteRestApiVersionConnection

`DELETE /api-catalog/rest-apis/{id}/versions/{versionId}/connections/{connectionId}`

Operation ID: `deleteRestApiVersionConnection`.

The resource for getting a specific connection of an API version.

Deletes a connection of an API version. Supported only for connections of ANYPOINT-source APIs; any other source returns 400. The operation is not idempotent, a second call returns 404, and the cleanup of the underlying credentials and permission set is not atomic. The default connection of the API cannot be deleted (409); set another connection as default first.

#### Parameters

*   `id` (path, string, required) The serialized REST API identifier as returned by getRestApis.
*   `versionId` (path, string, required) The ID of the API version, as returned by getRestApiVersions.
*   `connectionId` (path, string, required) The ID of the connection.

#### Responses

*   **204** Deleted.
*   **400** Invalid REST API id, or unsupported source (only ANYPOINT is supported).
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** REST API, version or connection not found, unsupported source, or version not part of this REST API.
*   **409** The connection is the default connection of the API and cannot be deleted.
*   **500** Internal server error.

### PATCH updateRestApiVersionConnection

`PATCH /api-catalog/rest-apis/{id}/versions/{versionId}/connections/{connectionId}`

Operation ID: `updateRestApiVersionConnection`.

The resource for getting a specific connection of an API version.

Updates a connection of an API version. Supported only for connections of ANYPOINT-source APIs; any other source returns 400. Null, omitted or blank fields keep their current value, and a field cannot be cleared through this operation. The connection name, source, API version and destination instance cannot be changed. A managed connection stays managed unless externalCredentialName is supplied, which intentionally switches it to that existing external credential. A label or description change re-evaluates the access status from the SLA tier, as the UI edit does (an approved manual-approval tier may go back to pending approval). The request and response never carry secrets.

#### Parameters

*   `id` (path, string, required) The serialized REST API identifier as returned by getRestApis.
*   `versionId` (path, string, required) The ID of the API version, as returned by getRestApiVersions.
*   `connectionId` (path, string, required) The ID of the connection.

#### Request body (required)

Media type: `application/json`. Schema: `ApiVersionConnectionUpdateInputRepresentation`.

#### Responses

*   **200** The refreshed API version connection.
    
    Media type: `application/json`. Schema: `ApiVersionConnectionRepresentation`.
    
*   **400** Invalid REST API id, missing body, invalid label/description, unknown external credential, unknown SLA tier, or unsupported source (only ANYPOINT is supported).
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** REST API, version or connection not found, unsupported source, or version not part of this REST API.
*   **422** The update could not be applied by a downstream service.
*   **500** Internal server error.

### GET getApiVersions

`GET /api-catalog/sources/{sourceId}/apis/{apiId}/versions`

Operation ID: `getApiVersions`.

The resource for getting API versions.

Gets all the API versions.

#### Parameters

*   `sourceId` (path, string, required) The ID of the source of the API.
*   `apiId` (path, string, required) The ID of the API.

#### Responses

*   **200** A collection of API versions.
    
    Media type: `application/json`. Schema: `ApiVersionCollectionRepresentation`.
    
*   **400** Invalid source ID or API ID supplied.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** API not found.
*   **500** Internal server error.

### GET getApiVersion

`GET /api-catalog/sources/{sourceId}/apis/{apiId}/versions/{apiVersionId}`

Operation ID: `getApiVersion`.

The resource for getting a specific API version.

Gets an API version.

#### Parameters

*   `sourceId` (path, string, required) The ID of the source of the API.
*   `apiId` (path, string, required) The ID of the API.
*   `apiVersionId` (path, string, required) The ID of the API version.

#### Responses

*   **200** The API version.
    
    Media type: `application/json`. Schema: `ApiVersionOutputRepresentation`.
    
*   **400** Invalid source ID or API ID supplied.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** API version not found.
*   **500** Internal server error.

### GET getApiVersionOperations

`GET /api-catalog/sources/{sourceId}/apis/{apiId}/versions/{apiVersionId}/operations`

Operation ID: `getApiVersionOperations`.

The resource for getting a API version operations.

Gets all API version operations.

#### Parameters

*   `sourceId` (path, string, required) The ID of the source of the API.
*   `apiId` (path, string, required) The ID of the API.
*   `apiVersionId` (path, string, required) The ID of the API version.

#### Responses

*   **200** A collection of API version operations.
    
    Media type: `application/json`. Schema: `ApiVersionOperationCollectionRepresentation`.
    
*   **400** Invalid source ID or API ID supplied.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** API version not found.
*   **500** Internal server error.

### GET listMcpServers

`GET /api-catalog/mcp-servers`

Operation ID: `listMcpServers`.

Collection resource for MCP servers. External MCP servers (`type`\=`EXTERNAL`) are registered against a remote MCP endpoint URL. Custom Salesforce-hosted MCP servers (`type`\=`PLATFORM`) are created inactive. You curate tools and prompts from APIs in your catalog, then activate the server.

Lists registered MCP servers.

#### Parameters

*   `label` (query, string) Filter by label (case-insensitive partial match).
*   `type` (query, string) Filter by server type. `EXTERNAL` is an external MCP server. `PLATFORM` is a Salesforce-hosted MCP server.  
    Allowed values: `EXTERNAL`, `PLATFORM`.
*   `source` (query, string) Filter the list of external MCP servers (`type`\=`EXTERNAL`) by subtype. This filter does not apply to Salesforce-hosted MCP servers. `MANUAL` lists external servers you register yourself. `ANYPOINT` lists MuleSoft servers that are synced into your catalog. Requesting a subtype the row-level gate does not admit returns an empty list (200).  
    Allowed values: `MANUAL`, `ANYPOINT`.
*   `status` (query, string) Filter by status. For external MCP servers: `ACTIVE`, `DISCONNECTED`. For Salesforce-hosted MCP servers: `INCOMPLETE`, `INVALID`, `INACTIVE`, `NOT_APPLICABLE`, `CUSTOM`.  
    Allowed values: `ACTIVE`, `DISCONNECTED`, `INCOMPLETE`, `INVALID`, `INACTIVE`, `NOT_APPLICABLE`, `CUSTOM`.

#### Responses

*   **200** A collection of MCP servers (may be empty).
    
    Media type: `application/json`. Schema: `McpServerCollectionRepresentation`.
    
*   **401** Unauthorized.
*   **403** Forbidden.
*   **500** Internal server error.

### POST createMcpServer

`POST /api-catalog/mcp-servers`

Operation ID: `createMcpServer`.

Collection resource for MCP servers. External MCP servers (`type`\=`EXTERNAL`) are registered against a remote MCP endpoint URL. Custom Salesforce-hosted MCP servers (`type`\=`PLATFORM`) are created inactive. You curate tools and prompts from APIs in your catalog, then activate the server.

Creates a Salesforce-hosted MCP server or registers an external MCP server. Set `type` in the request body. For Salesforce-hosted servers (`PLATFORM`), the server is created inactive. `serverUrl` and `authorization` are not required. Curate tools and prompts from APIs in your catalog, then replace the allowlist with PUT /assets. For external servers (`EXTERNAL`), Salesforce connects to the remote endpoint and fetches available tools. The response includes the discovered tools so you can add them to the allowlist with PUT /assets.

#### Request body (required)

Media type: `application/json`. Schema: `McpServerCreateInputRepresentation`.

#### Responses

*   **201** Server created or registered. For an external MCP server, the response includes the server record and the tools discovered during the initial fetch. For a Salesforce-hosted MCP server, the assets list is empty.
    
    Media type: `application/json`. Schema: `McpServerCreateOutputRepresentation`.
    
*   **400** Validation error.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **409** A server with the same name already exists in this org.
*   **422** External MCP servers (`type`\=`EXTERNAL`) only. The request was syntactically valid but could not be processed: the remote MCP server at `serverUrl` could not be reached during auto-fetch, or its response was unusable. The server is NOT persisted; resubmit with a corrected `serverUrl` and/or `authorization`.
*   **500** Internal server error.

### GET getMcpServer

`GET /api-catalog/mcp-servers/{id}`

Operation ID: `getMcpServer`.

Single MCP server resource.

Gets MCP server metadata.

#### Parameters

*   `id` (path, string, required) The MCP server identifier.

#### Responses

*   **200** The MCP server.
    
    Media type: `application/json`. Schema: `McpServerOutputRepresentation`.
    
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** MCP server not found.
*   **500** Internal server error.

### PUT updateMcpServer

`PUT /api-catalog/mcp-servers/{id}`

Operation ID: `updateMcpServer`.

Single MCP server resource.

Updates MCP server metadata. For external MCP servers, this resource can also update the endpoint URL and credentials. Top-level scalars use PATCH semantics; the `authorization` block uses REPLACE semantics. `name`, `type`, and `active` are immutable through this resource. Activate or deactivate a custom Salesforce-hosted MCP server with POST /activate and POST /deactivate.

#### Parameters

*   `id` (path, string, required) The MCP server identifier.

#### Request body (required)

Media type: `application/json`. Schema: `McpServerUpdateInputRepresentation`.

#### Responses

*   **200** The updated MCP server.
    
    Media type: `application/json`. Schema: `McpServerOutputRepresentation`.
    
*   **400** Validation error.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** MCP server not found.
*   **500** Internal server error.

### DELETE deleteMcpServer

`DELETE /api-catalog/mcp-servers/{id}`

Operation ID: `deleteMcpServer`.

Single MCP server resource.

Hard-deletes an MCP server. Cascades to all allowlisted assets and the connection record. Irreversible. A custom Salesforce-hosted MCP server must be inactive before it can be deleted.

#### Parameters

*   `id` (path, string, required) The MCP server identifier.

#### Responses

*   **204** Deleted.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** MCP server not found.
*   **500** Internal server error.

### POST activateMcpServer

`POST /api-catalog/mcp-servers/{id}/activate`

Operation ID: `activateMcpServer`.

Activates a custom Salesforce-hosted MCP server.

Activates a custom Salesforce-hosted MCP server. The operation is idempotent and returns no response body.

#### Parameters

*   `id` (path, string, required) The custom Salesforce-hosted MCP server identifier.

#### Responses

*   **204** The server is active (or was already active); no content is returned.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** MCP server not found.
*   **422** The server is not a custom Salesforce-hosted MCP server, or it cannot be activated.
*   **500** Internal server error.

### POST deactivateMcpServer

`POST /api-catalog/mcp-servers/{id}/deactivate`

Operation ID: `deactivateMcpServer`.

Deactivates a custom Salesforce-hosted MCP server.

Deactivates a custom Salesforce-hosted MCP server. The operation is idempotent and returns no response body.

#### Parameters

*   `id` (path, string, required) The custom Salesforce-hosted MCP server identifier.

#### Responses

*   **204** The server is inactive (or was already inactive); no content is returned.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** MCP server not found.
*   **422** The server is not a custom Salesforce-hosted MCP server, or it cannot be deactivated.
*   **500** Internal server error.

### POST fetchMcpServer

`POST /api-catalog/mcp-servers/{id}/fetch`

Operation ID: `fetchMcpServer`.

Stateless read-through to the external MCP server. Contacts the remote server, fetches its current asset manifest, and returns a merged view of remote assets and locally stored overrides. Does NOT persist anything.

Fetch current metadata from the external MCP server (stateless). Returns the merged list of remote-advertised assets and locally-stored assets so the caller can decide what to allowlist via PUT /assets. Not applicable to Salesforce-hosted MCP servers.

#### Parameters

*   `id` (path, string, required) The MCP server identifier.

#### Responses

*   **200** Live merged view of remote assets and locally stored overrides.
    
    Media type: `application/json`. Schema: `McpServerFetchOutputRepresentation`.
    
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** MCP server not found.
*   **422** The server is Salesforce-hosted (`type`\=`PLATFORM`). Fetch applies only to external MCP servers (`type`\=`EXTERNAL`). Alternatively, the remote MCP server at `serverUrl` could not be reached or returned an unusable response.
*   **500** Internal server error.

### GET listMcpServerAssets

`GET /api-catalog/mcp-servers/{id}/assets`

Operation ID: `listMcpServerAssets`.

Allowlisted assets for an MCP server. PUT replaces the full allowlist; GET reads the current allowlist.

Lists allowlisted assets on the MCP server.

#### Parameters

*   `id` (path, string, required) The MCP server identifier.

#### Responses

*   **200** A collection of allowlisted assets.
    
    Media type: `application/json`. Schema: `McpServerAssetCollectionRepresentation`.
    
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** MCP server not found.
*   **500** Internal server error.

### PUT replaceMcpServerAssets

`PUT /api-catalog/mcp-servers/{id}/assets`

Operation ID: `replaceMcpServerAssets`.

Allowlisted assets for an MCP server. PUT replaces the full allowlist; GET reads the current allowlist.

Replaces the full set of assets for the server. Assets in the body are stored; previously stored assets omitted from the body are removed from the allowlist.

Behavior depends on the server's source:

*   External MCP servers (`source`\=`MCP_SERVER`): assets are resolved by `id`/`name`; the Salesforce-hosted discriminator fields (`source`, `sourceId`, `assetId`) are ignored.
*   Custom Salesforce-hosted MCP servers: full replace across tools and prompts, fanned out to the Salesforce-hosted write paths. Each item is discriminated by (`kind`, `source`). Tools and prompts are both replaced from the payload: omitting every item of a kind empties that part of the allowlist. The server must be inactive before its allowlist can be changed.
*   Standard Salesforce-hosted MCP servers (source `PLATFORM_SERVER`): read-only; returns 422.

#### Parameters

*   `id` (path, string, required) The MCP server identifier.

#### Request body (required)

Media type: `application/json`. Schema: `McpServerAssetReplaceInputRepresentation`.

#### Responses

*   **200** The post-replacement asset list.
    
    Media type: `application/json`. Schema: `McpServerAssetCollectionRepresentation`.
    
*   **400** Validation error.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** MCP server not found.
*   **422** Allowlist replacement could not be applied. For an external MCP server, an asset id did not resolve to a stored or remote-advertised tool, or the activation adapter rejected the change. For a standard Salesforce-hosted MCP server, asset curation is not supported (read-only). For a custom Salesforce-hosted MCP server, a tool item was missing `source`/`sourceId`/`assetId`, or validation failed.
*   **500** Internal server error.

### GET getMcpServerAsset

`GET /api-catalog/mcp-servers/{id}/assets/{assetId}`

Operation ID: `getMcpServerAsset`.

Single allowlisted asset.

Gets a single allowlisted asset.

#### Parameters

*   `id` (path, string, required) The MCP server identifier.
*   `assetId` (path, string, required) The allowlisted asset identifier.

#### Responses

*   **200** The asset.
    
    Media type: `application/json`. Schema: `McpServerAssetOutputRepresentation`.
    
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** MCP server or asset not found.
*   **500** Internal server error.

### PUT updateMcpServerAsset

`PUT /api-catalog/mcp-servers/{id}/assets/{assetId}`

Operation ID: `updateMcpServerAsset`.

Single allowlisted asset.

Updates a single allowlisted asset's metadata (name, label, description, active flag). For Salesforce-hosted MCP servers, per-asset activation is unsupported; omit `active`. A custom Salesforce-hosted MCP server must be inactive before its asset metadata can be changed.

#### Parameters

*   `id` (path, string, required) The MCP server identifier.
*   `assetId` (path, string, required) The allowlisted asset identifier.

#### Request body (required)

Media type: `application/json`. Schema: `McpServerAssetUpdateInputRepresentation`.

#### Responses

*   **200** The updated asset.
    
    Media type: `application/json`. Schema: `McpServerAssetOutputRepresentation`.
    
*   **400** Validation error.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** MCP server or asset not found.
*   **422** The mutation is not supported for this server state or source. Salesforce-hosted MCP servers reject per-asset `active` changes and reject asset mutation while the server is active.
*   **500** Internal server error.

### DELETE deleteMcpServerAsset

`DELETE /api-catalog/mcp-servers/{id}/assets/{assetId}`

Operation ID: `deleteMcpServerAsset`.

Single allowlisted asset.

Removes a single asset from the allowlist. If the remote MCP server still exposes the asset, it will reappear as newly discovered on the next fetch. A custom Salesforce-hosted MCP server must be inactive before an asset can be removed.

#### Parameters

*   `id` (path, string, required) The MCP server identifier.
*   `assetId` (path, string, required) The allowlisted asset identifier.

#### Responses

*   **204** Asset removed from allowlist.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** MCP server or asset not found.
*   **422** The asset cannot be removed in the current server state or source.
*   **500** Internal server error.

### GET getMcpServerAssetDetails

`GET /api-catalog/mcp-servers/{id}/assets/{assetId}/details`

Operation ID: `getMcpServerAssetDetails`.

Detailed schema information for a single allowlisted asset.

Gets the input/output schema details for a single allowlisted asset.

#### Parameters

*   `id` (path, string, required) The MCP server identifier.
*   `assetId` (path, string, required) The allowlisted asset identifier.

#### Responses

*   **200** The asset details.
    
    Media type: `application/json`. Schema: `McpServerAssetDetailsRepresentation`.
    
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** MCP server or asset not found.
*   **422** The asset's schema details could not be resolved (e.g. the underlying tool definition is missing or invalid).
*   **500** Internal server error.

### GET listMcpServerAssetSources

`GET /api-catalog/mcp-servers/{id}/assets/available/sources`

Operation ID: `listMcpServerAssetSources`.

Asset sources that are enabled for curation onto one custom Salesforce-hosted MCP server. This is capability discovery only and does not enumerate source instances or assets.

Lists catalog or assigned asset sources and every MCP kind each source supports.

#### Parameters

*   `id` (path, string, required) The custom Salesforce-hosted MCP server identifier.

#### Responses

*   **200** Enabled sources for discovering tools and prompts that you can add to a Salesforce-hosted MCP server.
    
    Media type: `application/json`. Schema: `McpAssetSourceCollectionRepresentation`.
    
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** MCP server not found.
*   **422** The target is not a custom Salesforce-hosted MCP server.
*   **500** Internal server error.

### GET listMcpServerAvailableAssetSourceInstances

`GET /api-catalog/mcp-servers/{id}/assets/available/sources/{source}`

Operation ID: `listMcpServerAvailableAssetSourceInstances`.

Source instances (API products) found in the catalog or assigned to the custom Salesforce-hosted MCP server. Assets are listed from the selected instance through the child route.

Lists the available API products/source instances for one source.

#### Parameters

*   `id` (path, string, required) The custom Salesforce-hosted MCP server identifier.
*   `source` (path, string, required) Public asset source. `PLATFORM_SERVER` represents standard Salesforce-hosted MCP servers. `PROMPT` represents both prompt-as-tool and native Prompt Builder assets.  
    Allowed values: `APEX_REST`, `APEX_ACTION`, `FLOW_ACTION`, `AURA_ENABLED`, `NAMED_QUERY`, `PLATFORM_AGENT`, `CONNECT`, `HEROKU`, `PROMPT`, `PLATFORM_SERVER`.

#### Responses

*   **200** Available API products/source instances for the selected source.
    
    Media type: `application/json`. Schema: `McpAvailableAssetSourceInstanceCollectionRepresentation`.
    
*   **400** Invalid source.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** MCP server not found.
*   **422** The target is not a custom Salesforce-hosted MCP server.
*   **500** Internal server error.

### GET listMcpServerSourceAssets

`GET /api-catalog/mcp-servers/{id}/assets/available/sources/{source}/{sourceId}`

Operation ID: `listMcpServerSourceAssets`.

Assets from one source instance in the context of a custom Salesforce-hosted MCP server. The result includes both unassigned catalog assets and assigned server assets. Assigned assets missing from the source remain visible with `addedToServer=true` and their persisted serverAssetId.

Lists source and assigned assets from one source instance, optionally filtered by kind.

#### Parameters

*   `id` (path, string, required) The custom Salesforce-hosted MCP server identifier.
*   `source` (path, string, required) Public asset source.  
    Allowed values: `APEX_REST`, `APEX_ACTION`, `FLOW_ACTION`, `AURA_ENABLED`, `NAMED_QUERY`, `PLATFORM_AGENT`, `CONNECT`, `HEROKU`, `PROMPT`, `PLATFORM_SERVER`.
*   `sourceId` (path, string, required) Stable identifier of the selected API product/source instance.
*   `kind` (query, string) Optional asset-kind filter. When omitted, every kind supported by the source instance is returned.  
    Allowed values: `MCP_TOOL`, `MCP_PROMPT`.

#### Responses

*   **200** Unassigned assets from the selected source instance.
    
    Media type: `application/json`. Schema: `McpAvailableAssetCollectionRepresentation`.
    
*   **400** Invalid source or kind.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** MCP server or source instance not found.
*   **422** The target is not a custom Salesforce-hosted MCP server.
*   **500** Internal server error.

### GET listMcpServerInstances

`GET /api-catalog/mcp-servers/{id}/instances`

Operation ID: `listMcpServerInstances`.

Anypoint instances of a cataloged MCP server. GET lists the instances discovered for the server across its Anypoint environments.

Lists the Anypoint instances of the MCP server.

#### Parameters

*   `id` (path, string, required) The MCP server identifier.

#### Responses

*   **200** A collection of MCP server instances.
    
    Media type: `application/json`. Schema: `McpServerInstanceCollectionRepresentation`.
    
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** MCP server not found.
*   **500** Internal server error.

### POST createMcpServerConnection

`POST /api-catalog/mcp-servers/{id}/connections`

Operation ID: `createMcpServerConnection`.

Connections for a cataloged Anypoint MCP server. POST creates a connection for one of the server's instances by delegating to the shared connection-orchestration path — the same backend the Aura/Apex UI uses — so it works for MCP servers of the `ANYPOINT` subtype without going through the external-server registration write path (`type`\=`EXTERNAL`).

Creates a connection for one instance of the cataloged MCP server. The `instanceId` in the request body selects the target instance and is what the orchestration backend consumes; the path `id` identifies the MCP server (existence + gate check).

#### Parameters

*   `id` (path, string, required) The MCP server identifier.

#### Request body (required)

Media type: `application/json`. Schema: `McpServerConnectionInputRepresentation`.

#### Responses

*   **201** The created connection.
    
    Media type: `application/json`. Schema: `McpServerConnectionOutputRepresentation`.
    
*   **400** Validation error: missing instanceId; invalid connection name/label/description; an slaTierId that does not exist on the instance; or a missing slaTierId when the instance requires one.
*   **401** Unauthorized.
*   **403** Forbidden.
*   **404** MCP server not found.
*   **409** A connection with the same name already exists.
*   **422** The request was syntactically valid but the connection could not be established — a downstream orchestration failure (the MuleSoft C2C exchange, named credential, external credential, external service, permission set, product instance, or an unsupported policy step failed).
*   **500** Internal server error.

## Schemas

### ApiSourceCollectionRepresentation

Represents a collection of API sources.

*   `sources` (_array of string_) Sources list.  
    Maximum items: 10.

### ApiCollectionRepresentation

Represents a collection of APIs.

*   `apis` (_array of ApiOutputRepresentation_) API list.  
    Maximum items: 100.

### ApiOutputRepresentation

Represents an API.

*   `id` (_string_, required) The ID of the API.
*   `label` (_string_, required) The name of the API.
*   `description` (_string_) The description of the API.
*   `providerType` (_string_, required) The provider type of the API.
*   `properties` (_object_)
    
    Additional source-specific properties.
    
    For MCP server sources (`PLATFORM_CUSTOM_MCP_SERVER`, `PLATFORM_STANDARD_MCP_SERVER`):
    
    *   serverUrl: The MCP server endpoint URL
    *   isActive: Whether the MCP server is currently active (boolean)
    
    For other sources: empty object
    

### RestApiCollectionRepresentation

Represents a collection of REST APIs.

*   `restApis` (_array of RestApiOutputRepresentation_) The REST APIs.  
    Maximum items: 100.

### RestApiOutputRepresentation

Represents a REST API.

*   `id` (_string_, required) Opaque serialized identifier of the REST API.
*   `source` (_string_, required) The catalog source of the API (Source enum name).
*   `label` (_string_, required) The name of the REST API.
*   `description` (_string_) The description of the REST API.

### RestApiVersionCollectionRepresentation

Represents a collection of REST API versions.

*   `restApiVersions` (_array of RestApiVersionOutputRepresentation_) The REST API versions.  
    Maximum items: 100.

### RestApiVersionOutputRepresentation

Represents a version of a REST API.

*   `id` (_string_, required) The raw ID of the API version.
*   `restApiId` (_string_, required) The serialized identifier of the parent REST API, as returned by getRestApis.
*   `source` (_string_, required) The catalog source of the API version (Source enum name).
*   `label` (_string_, required) The label of the API version.
*   `description` (_string_) The description of the API version.
*   `version` (_string_) The version of the API version.
*   `externalSourceIdentifier` (_string_) The external source ID of the API version.
*   `developerName` (_string_) The developer name of the API version.

### ApiVersionOperationCollectionRepresentation

Represents a collection of API version operations.

*   `apiVersionOperations` (_array of ApiVersionOperationOutputRepresentation_) API version operation list.  
    Maximum items: 100.

### ApiVersionConnectionCollectionRepresentation

Represents a collection of API version connections. The full result is returned in one page.

*   `connections` (_array of ApiVersionConnectionRepresentation_) API version connection list.

### ApiVersionConnectionRepresentation

Represents a connection of an API version.

*   `id` (_string_, required) Connection identifier.
*   `uniqueName` (_string_) Connection developer name.
*   `label` (_string_) Connection label.
*   `description` (_string_) Connection description.
*   `status` (_string_) Connection status.  
    Allowed values: `ACTIVE`, `INCOMPLETE`, `INVALID`, `INACTIVE`, `NOT_APPLICABLE`, `CUSTOM`, `DISCONNECTED`.
*   `isDefault` (_boolean_) Whether this is the default connection of the API version.
*   `namedCredentialId` (_string_) Identifier of the named credential backing the connection.
*   `namedCredentialName` (_string_) Name of the named credential backing the connection.
*   `externalCredentialId` (_string_) Identifier of the external credential.
*   `externalCredentialName` (_string_) Name of the external credential.
*   `externalCredentialLabel` (_string_) Label of the external credential.
*   `permissionSetId` (_string_) Identifier of the permission set backing the connection.
*   `permissionSetName` (_string_) Name of the permission set backing the connection.
*   `externalServiceRegistrationId` (_string_) Identifier of the external service registration, when applicable.
*   `slaTierId` (_string_) Identifier of the SLA tier, when applicable.
*   `activatedActions` (_integer_) Number of activated actions using the connection.

### ApiVersionConnectionUpdateInputRepresentation

Payload to update a connection of an API version. All fields are optional: null, omitted or blank keeps the current value, and a field cannot be cleared through PATCH. The connection name, source, API version and destination instance cannot be changed.

*   `label` (_string_) New connection label. Null, omitted or blank keeps the current value.
*   `description` (_string_) New connection description. Null, omitted or blank keeps the current value.
*   `slaTierId` (_string_) New SLA tier id. Null, omitted or blank keeps the current tier.
*   `externalCredentialName` (_string_) Name of an existing external credential to use. Null, omitted or blank keeps the current one (a managed connection stays managed); a non-blank value switches the connection to that credential.

### ApiVersionCollectionRepresentation

Represents a collection of API versions.

*   `apiVersions` (_array of ApiVersionOutputRepresentation_) API version list.  
    Maximum items: 100.

### ApiVersionOutputRepresentation

Represents an API version.

*   `id` (_string_, required) The ID of the API version.
*   `label` (_string_, required) The label of the API version.
*   `description` (_string_) The description of the API version.
*   `providerType` (_string_, required) The provider type of the API version.
*   `version` (_string_, required) The version of the API version.
*   `externalSourceIdentifier` (_string_, required) The external source ID of the API version.
*   `developerName` (_string_) The developer name of the API version.

### McpServerCollectionRepresentation

A collection of MCP servers.

*   `mcpServers` (_array of McpServerOutputRepresentation_) MCP server list.  
    Maximum items: 100.

### McpServerCreateInputRepresentation

Payload to create a Salesforce-hosted MCP server or register an external MCP server. `type` is required (`EXTERNAL` or `PLATFORM`). For external MCP servers, `serverUrl` is required and an initial fetch is performed against it. For Salesforce-hosted MCP servers, the server is created inactive; `serverUrl` and `authorization` are not applicable. `serverUrl` is therefore conditional: required only when `type`\=`EXTERNAL`. The conditional requirement is enforced at runtime by the request mapper, not by this schema.

*   `name` (_string_, required) Developer name (unique within the org). Immutable after create.
*   `label` (_string_) Human-readable label.
*   `description` (_string_) Description of the MCP server.
*   `type` (_string_, required) Server type. Required. `EXTERNAL` is an external MCP server. `PLATFORM` is a Salesforce-hosted MCP server. Immutable after create.  
    Allowed values: `EXTERNAL`, `PLATFORM`.
*   `serverUrl` (_string_) External MCP servers only. The remote MCP endpoint URL. Required when `type`\=`EXTERNAL`.
*   `managed` (_boolean_) External MCP servers only. When true, API Catalog auto-provisions the External Credential.
*   `authorization` (_McpServerAuthorizationInputRepresentation_) External MCP servers only. Authorization configuration.
    
    One of: `McpServerAuthorizationInputRepresentation`.
    

### McpServerCreateOutputRepresentation

Response to creating a Salesforce-hosted MCP server or registering an external MCP server. Contains the created server and, for an external MCP server, the tools discovered from the remote MCP endpoint during the auto-fetch.

*   `server` (_McpServerOutputRepresentation_, required) The created or registered MCP server.
    
    One of: `McpServerOutputRepresentation`.
    
*   `assets` (_array of McpFetchedAssetRepresentation_, required) Assets discovered during auto-fetch.  
    Maximum items: 500.

### McpServerOutputRepresentation

Represents an external or Salesforce-hosted MCP server.

*   `id` (_string_, required) External ID of the MCP server.
*   `name` (_string_, required) Developer name (unique within the org).
*   `label` (_string_) Human-readable label.
*   `description` (_string_) Description of the MCP server.
*   `type` (_string_, required) Server type. `EXTERNAL` is an external MCP server. `PLATFORM` is a Salesforce-hosted MCP server.  
    Allowed values: `EXTERNAL`, `PLATFORM`.
*   `source` (_string_) Server subtype. External MCP servers use `MANUAL` or `ANYPOINT`. Salesforce-hosted MCP servers use `CUSTOM` or `STANDARD`.  
    Allowed values: `MANUAL`, `ANYPOINT`, `CUSTOM`, `STANDARD`.
*   `active` (_boolean_) Whether the server is active. For a Salesforce-hosted MCP server, this is the activation state. For an external MCP server, this indicates whether a usable connection is configured.
*   `serverUrl` (_string_) MCP endpoint URL. Remote URL for an external MCP server. Generated hosted URL for a Salesforce-hosted MCP server.
*   `createdById` (_string_) ID of the creating user.
*   `createdDate` (_string_) Server creation timestamp (ISO-8601).
*   `lastModifiedById` (_string_) ID of the last-modifying user.
*   `lastModifiedDate` (_string_) Last modification timestamp (ISO-8601).
*   `riskScore` (_string_) EXTERNAL only. Server-level security risk score sourced from MCP Referential Integrity health (`LOW`, `MEDIUM`, `HIGH`, or `UNAVAILABLE`). Omitted when the server has no health record (never scanned, PLATFORM, or Anypoint with no registration).  
    Allowed values: `LOW`, `MEDIUM`, `HIGH`, `UNAVAILABLE`.
*   `connectionHealth` (_string_) EXTERNAL only. Health of the server's tools relative to their last synced definition, sourced from MCP Referential Integrity health: `CONNECTED` (in sync — the tools match the synced definition, covering both healthy tools and newly added tools that have not drifted), `OUT_OF_SYNC` (at least one tool's schema/description changed OR a tool was removed on the remote server — both surface as this single value), or `UNAVAILABLE` (the server is unreachable, or no health record has been synthesized for it). Omitted only when the server has no health record at all (PLATFORM, or an external product with no registration).  
    Allowed values: `CONNECTED`, `OUT_OF_SYNC`, `UNAVAILABLE`.

### McpServerUpdateInputRepresentation

Payload to update MCP server metadata. For external MCP servers, the payload can also update `serverUrl` or replace the `authorization` block. `name`, `type`, and `active` are immutable through this payload. Top-level scalars use PATCH semantics; the `authorization` block uses REPLACE semantics. To activate or deactivate a custom Salesforce-hosted MCP server, use POST /activate and POST /deactivate.

*   `label` (_string_) Human-readable label.
*   `description` (_string_) Description of the MCP server.
*   `serverUrl` (_string_) External MCP servers only. The remote MCP endpoint URL.
*   `authorization` (_McpServerAuthorizationInputRepresentation_) External MCP servers only. Authorization configuration (replaced as a unit).
    
    One of: `McpServerAuthorizationInputRepresentation`.
    

### McpServerFetchOutputRepresentation

Read-only merged view returned by POST /fetch. No changes are persisted.

*   `assets` (_array of McpFetchedAssetRepresentation_, required) Merged list of remote assets and locally stored overrides.  
    Maximum items: 500.
*   `serverFingerprint` (_string_) Optimistic-concurrency token for the current server definition. Echo it back unchanged on PUT /assets to detect and reject an intervening server change. Null when no drift assessment ran (e.g. Referential Integrity off).

### McpServerAssetCollectionRepresentation

A collection of allowlisted MCP server assets.

*   `assets` (_array of McpServerAssetOutputRepresentation_) Allowlisted asset list.  
    Maximum items: 200.

### McpServerAssetReplaceInputRepresentation

Full-replacement allowlist input. Listed assets are stored; previously stored assets omitted from the body are removed from the allowlist. Round-trip-compatible with McpServerFetchOutputRepresentation: callers can pass through the assets\[\] from a prior /fetch response unchanged.

*   `assets` (_array of McpServerAssetReplaceItemRepresentation_, required) Desired asset allowlist.  
    Maximum items: 200.
*   `serverFingerprint` (_string_) Optional optimistic-concurrency token: the server fingerprint from a prior /fetch response. When supplied, the save is rejected (server-changed error) if the live server definition no longer matches it. When omitted, no concurrency check is performed and the latest definition is stored.

### McpServerAssetOutputRepresentation

An allowlisted asset stored for an MCP server.

*   `id` (_string_, required) Server-assigned record ID.
*   `name` (_string_, required) Asset name. Unique within the server.
*   `label` (_string_) Human-readable label.
*   `description` (_string_) Asset description.
*   `kind` (_string_, required) Asset kind. One of MCP\_TOOL, MCP\_PROMPT, MCP\_RESOURCE.
*   `annotations` (_McpToolAnnotationsOutputRepresentation_) MCP tool annotations. Absent for prompts or when unset.
    
    One of: `McpToolAnnotationsOutputRepresentation`.
    

### McpServerAssetUpdateInputRepresentation

Update a single allowlisted asset's metadata (name, label, description, and MCP tool annotation hints). Omitted fields are preserved: only fields present in the body are written, so a null annotation leaves the persisted value untouched.

*   `name` (_string_) New asset name.
*   `label` (_string_) Human-readable label.
*   `description` (_string_) Asset description.
*   `annotations` (_McpToolAnnotationsInputRepresentation_) MCP tool annotations. Omit the object or individual hints to preserve them.
    
    One of: `McpToolAnnotationsInputRepresentation`.
    

### McpServerAssetDetailsRepresentation

Detailed schema information for a single allowlisted MCP server asset. inputSchema and outputSchema each carry a JSON Schema document as a nested JSON object describing the asset's expected input and output shapes.

*   `inputSchema` (_object_) JSON Schema object describing the asset's input shape.
*   `outputSchema` (_object_) JSON Schema object describing the asset's output shape.

### McpAssetSourceCollectionRepresentation

Enabled sources and supported kinds for discovering tools and prompts that you can add to a Salesforce-hosted MCP server.

*   `sources` (_array of McpAssetSourceRepresentation_, required) Enabled source/kind pairs.  
    Maximum items: 20.

### McpAvailableAssetSourceInstanceCollectionRepresentation

API products/source instances available from one asset source.

*   `apiProducts` (_array of McpAvailableAssetSourceInstanceRepresentation_, required) Available API products/source instances.

### McpAvailableAssetCollectionRepresentation

A source-scoped union of current catalog assets and assigned server assets. The full result is returned in one page; cursor pagination is a documented follow-up.

*   `assets` (_array of McpAvailableAssetRepresentation_) Available asset list.

### McpServerInstanceCollectionRepresentation

A collection of Anypoint instances for an MCP server.

*   `instances` (_array of McpServerInstanceOutputRepresentation_) Instance list.  
    Maximum items: 200.

### McpServerConnectionInputRepresentation

Payload to create a connection for one instance of a cataloged MCP server. `instanceId` selects the target instance; `connectionName` and `connectionLabel` name the connection; the remaining fields are optional and configure it further.

*   `instanceId` (_string_, required) The cataloged API instance id to connect (required).
*   `connectionName` (_string_, required) Developer name for the connection (required). Must be 2–60 characters, alphanumeric (letters and digits only, no spaces or punctuation), and must not start with a digit.
*   `connectionLabel` (_string_, required) Human-readable label for the connection (required). Must be 2–80 characters.
*   `connectionDescription` (_string_) Optional description of the connection.
*   `slaTierId` (_string_) SLA tier id to request against the instance. Required when the instance exposes SLA tiers; must be omitted for an instance with no tiers. The approval mode (auto vs. manual) is NOT taken from the caller — it is resolved server-side from the tier's real configuration in Anypoint, so a connection can never be created with a mismatched approval mode.

### McpServerConnectionOutputRepresentation

A connection created for an instance of a cataloged MCP server.

*   `id` (_string_, required) Connection identifier (the named credential id).
*   `uniqueName` (_string_) Connection developer name.
*   `description` (_string_) Connection description.
*   `catalogedApiInstanceId` (_string_) The cataloged API instance the connection was created for.
*   `permissionSetId` (_string_) Identifier of the permission set backing the connection.
*   `externalServiceRegistrationId` (_string_) Identifier of the external service registration, when applicable.
*   `namedCredentialId` (_string_) Identifier of the named credential backing the connection.

### ApiVersionOperationOutputRepresentation

Represents an API version operation.

*   `id` (_string_) The ID of the operation.
*   `name` (_string_, required) The name of the operation.
*   `method` (_string_, required) The operation method.
*   `description` (_string_) The operation method.
*   `resource` (_string_, required) The path of the operation.
*   `isActive` (_boolean_, required) Flag indicating whether the operation is an invocable action.

### McpServerAuthorizationInputRepresentation

Authorization payload for an external MCP server (`type`\=`EXTERNAL`). Discriminated by authType. Required fields by authType: OAUTH: identityProvider, clientId, clientSecret, scope NO\_AUTH: authType only. EXISTING\_EC: externalCredentialName

*   `authType` (_string_, required) One of OAUTH, NO\_AUTH, EXISTING\_EC.
*   `identityProvider` (_string_) OAUTH only. Identity provider URL: the OAuth 2.0 token endpoint that mints client credentials access tokens used to authenticate to the remote MCP server.
*   `clientId` (_string_) OAUTH only. OAuth client ID.
*   `clientSecret` (_string_) OAUTH only. Write-only.
*   `scope` (_string_) OAUTH only. Space-delimited OAuth scopes.
*   `externalCredentialName` (_string_) EXISTING\_EC only. The developer name of an existing External Credential already provisioned in the org. When provided, no new External Credential is created; the MCP server's Named Credential is linked to this existing one.

### McpFetchedAssetRepresentation

An asset returned by the registration auto-fetch or POST /fetch.

*   `id` (_string_) Identifier of the asset.
*   `name` (_string_, required) Asset name.
*   `label` (_string_) Human-readable label.
*   `description` (_string_) Asset description.
*   `kind` (_string_, required) Asset kind. One of MCP\_TOOL, MCP\_PROMPT, MCP\_RESOURCE.
*   `active` (_boolean_) Whether the asset is currently active. Supported for external MCP server assets only; Salesforce-hosted MCP servers do not support per-asset activation.
*   `availableAsAgentAction` (_boolean_) True when this asset is exposed as an Agent Action (a `GenAiAction` record exists for the underlying tool). Once true, the asset cannot be deactivated via PUT /assets. To remove it from the allowlist, first delete the associated Agent Action; then PUT /assets without this asset will succeed. Alternatively, deleting the parent server with DELETE /mcp-servers/{id} removes the asset along with the server.
*   `status` (_string_)
    
    Drift status of this asset relative to the remote MCP server's current manifest, from this org's point of view:
    
    *   `IN_SYNC` – registered in this org and matches the remote definition.
    *   `OUT_OF_SYNC` – registered in this org but the remote definition has changed; in this case `description` reflects the remote's newer value (the server view).
    *   `NOT_REGISTERED` – advertised by the remote, not yet registered in this org.
    *   `ORPHANED` – registered in this org but no longer advertised by the remote.
*   `securityWarning` (_string_) Human-readable security warning for the tool description, if any. Present only when the description contains potentially problematic characters (invisible/control chars, decorative Unicode, or mixed scripts). The message matches the warning shown in the MCP server registration UI. This field is omitted when no security concerns are detected.

### McpServerAssetReplaceItemRepresentation

One item in an allowlist replacement request. Round-trip-compatible with McpFetchedAssetRepresentation and McpServerAssetOutputRepresentation: callers may take an asset from POST /{id}/fetch (or the assets\[\] returned at create time) and submit it directly here. For external MCP servers, `kind` is accepted for round-tripping and ignored, and at least one of `id` or `name` MUST be supplied (the asset is resolved by name when `id` is absent). For custom Salesforce-hosted MCP servers, `kind`, `source`, `sourceId`, and `assetId` form the source-scoped asset identity.

*   `id` (_string_) Identifier of the asset (taken from /fetch or the create-time assets\[\]). Optional; when omitted or null, `name` is used to resolve the asset.
*   `assetId` (_string_) Salesforce-hosted MCP servers only. Stable identifier of the asset within its source instance: the operation id for a tool, or the template devName for a native prompt. Required for Salesforce-hosted assets and ignored for external MCP servers.
*   `name` (_string_) Asset name. Required when `id` is absent. For external MCP servers this is the only stable identifier before allowlisting, since the local record id is assigned on first allowlist.
*   `label` (_string_) Optional label override.
*   `description` (_string_) Optional description override.
*   `active` (_boolean_) Whether the asset should be active. Defaults to true when omitted.
*   `kind` (_string_) Asset kind: MCP\_TOOL or MCP\_PROMPT. For external MCP servers (source `MCP_SERVER`) this is accepted for round-tripping and ignored; the asset is resolved by `id`/`name`. For custom Salesforce-hosted MCP servers it is load-bearing: together with `source` it determines which write path the item is routed to.
*   `source` (_string_) Underlying source of the asset. Used only for custom Salesforce-hosted MCP servers to determine how the item is written; ignored for external MCP servers. With `kind`: Salesforce-hosted tool (`kind`\=`MCP_TOOL`) -> public tool source (`APEX_REST`, `CONNECT`, `AURA_ENABLED`, `NAMED_QUERY`, `PLATFORM_AGENT`, `APEX_ACTION`, `FLOW_ACTION`, `HEROKU`, or `PROMPT`) with `sourceId` + `assetId`; `PROMPT` maps internally to the generated Prompts REST tool source. Standard tool (`kind`\=`MCP_TOOL`) -> `PLATFORM_SERVER` with `sourceId`\=standard-server devName and `assetId`\=tool name; native prompt (`kind`\=`MCP_PROMPT`) -> `PROMPT` with `assetId`\=template devName; standard prompt (`kind`\=`MCP_PROMPT`) -> `PLATFORM_SERVER` with `assetId`\=template devName.
*   `sourceId` (_string_) Identifier of the source instance containing the asset. Required for Salesforce-hosted tool items and unused for native prompts. For example, the API Product devName for a `CONNECT` tool. Ignored for external MCP servers.
*   `annotations` (_McpToolAnnotationsInputRepresentation_) MCP tool annotations supplied for this curated tool. Ignored for prompts.
    
    One of: `McpToolAnnotationsInputRepresentation`.
    

### McpToolAnnotationsOutputRepresentation

MCP tool behavioral hints. Absent for prompts or when no hints are available.

*   `readOnlyHint` (_boolean_) True when the tool does not modify its environment.
*   `destructiveHint` (_boolean_) True when the tool may perform destructive updates.
*   `idempotentHint` (_boolean_) True when repeated calls with the same arguments have no additional effect.
*   `openWorldHint` (_boolean_) True when the tool may interact with an open set of external entities.
*   `returnDirect` (_boolean_) True when the tool result should be returned without further model processing.

### McpToolAnnotationsInputRepresentation

MCP tool behavioral hints. Omitted hints preserve their persisted value on partial update.

*   `readOnlyHint` (_boolean_) True when the tool does not modify its environment.
*   `destructiveHint` (_boolean_) True when the tool may perform destructive updates.
*   `idempotentHint` (_boolean_) True when repeated calls with the same arguments have no additional effect.
*   `openWorldHint` (_boolean_) True when the tool may interact with an open set of external entities.
*   `returnDirect` (_boolean_) True when the tool result should be returned without further model processing.

### McpAssetSourceRepresentation

One enabled source and every MCP asset kind it supports. `PROMPT` and `PLATFORM_SERVER` can support both `MCP_TOOL` and `MCP_PROMPT`.

*   `source` (_string_, required) Concrete source token accepted by /assets/available/sources/{source}.
*   `kinds` (_array of string_, required) Asset kinds accepted for this source.  
    Items: Allowed values: `MCP_TOOL`, `MCP_PROMPT`. Maximum items: 2.

### McpAvailableAssetSourceInstanceRepresentation

One API product/source instance that can supply tools and prompts to a Salesforce-hosted MCP server.

*   `id` (_string_, required) Stable source-instance identifier used as sourceId in the child route and PUT /assets.
*   `name` (_string_, required) Developer name of the source instance.
*   `label` (_string_) Human-readable source-instance label.
*   `description` (_string_) Source-instance description.
*   `source` (_string_, required) Public asset source token.

### McpAvailableAssetRepresentation

A single catalog or assigned asset from one API source in your catalog. Catalog assets use (`kind`, `source`, `sourceId`, `assetId`) as their stable identity. Assigned `PLATFORM_AGENT` instances can repeat that tuple and are uniquely identified by `serverAssetId`.

*   `assetId` (_string_, required) Stable identity of the asset within its source instance: the operation id of a tool or the template devName of a native prompt. It round-trips into `assetId` on a McpServerAssetReplaceItem. It is not the curated server record id.
*   `name` (_string_, required) Asset name.
*   `label` (_string_) Human-readable label.
*   `description` (_string_) Asset description.
*   `kind` (_string_, required) Asset kind: MCP\_TOOL for a tool (an operation of an API product / agent / standard server), MCP\_PROMPT for a native Prompt Builder prompt.
*   `source` (_string_, required) Public source of the asset, and the value to round-trip into the `source` of a Salesforce-hosted asset-replace item. For ordinary tools one of `APEX_REST`, `APEX_ACTION`, `FLOW_ACTION`, `AURA_ENABLED`, `NAMED_QUERY`, `PLATFORM_AGENT`, `CONNECT`, or `HEROKU`. Prompt Builder assets report `PROMPT` for both `MCP_TOOL` and `MCP_PROMPT`; kind distinguishes the modes. Standard Salesforce-hosted MCP server assets report `PLATFORM_SERVER`.
*   `sourceId` (_string_) Identity of the source instance containing the asset, such as an API Product devName. Present for tools and native prompts. For a native prompt it equals the template devName. Round-trips into `sourceId` on an asset-replace item when required.
*   `sourceName` (_string_) Display name of the source instance.
*   `addedToServer` (_boolean_, required) Whether this asset is currently assigned to the target MCP server.
*   `serverAssetId` (_string_) Persisted server-asset identifier; null when addedToServer is false.
*   `annotations` (_McpToolAnnotationsOutputRepresentation_) MCP tool annotations inherited from the source. Absent for prompts or when unset.
    
    One of: `McpToolAnnotationsOutputRepresentation`.
    

### McpServerInstanceOutputRepresentation

An Anypoint instance of a cataloged MCP server.

*   `id` (_string_, required) Instance identifier.
*   `label` (_string_) Human-readable instance label.
*   `uri` (_string_) The instance endpoint URI.
*   `approvalType` (_string_) Access approval model for the instance. One of MANUAL\_APPROVAL, AUTO\_APPROVAL, NO\_APPROVAL.
*   `accessStatus` (_string_) Access status of the instance. One of APPROVED, PENDING, NO\_STATUS, NOT\_ACCESSIBLE, REJECTED, REVOKED, DELETED.
*   `instanceStatus` (_string_) Lifecycle status of the instance. One of READY\_TO\_USE, USED\_IN\_A\_CONNECTION, REQUIRES\_APPROVAL, PENDING\_APPROVAL, ACCESS\_REVOKED, ACCESS\_REJECTED, ACCESS\_DELETED.
*   `extensionMetadata` (_object_) Source-specific instance metadata as string-to-string entries. For Anypoint instances this carries the environment type/name/id, authentication method, and client provider.
    
    Additional properties: `string`.
    

### McpServerAuthorizationOutputRepresentation

Authorization metadata for an external MCP server (`type`\=`EXTERNAL`). Only the authType discriminator and OAUTH non-sensitive fields (identityProvider, scope) are returned on read; the sensitive clientId and clientSecret are stripped.

*   `authType` (_string_, required) One of OAUTH, NO\_AUTH, EXISTING\_EC.
*   `identityProvider` (_string_) OAUTH only. Identity provider URL (the OAuth 2.0 token endpoint).
*   `scope` (_string_) OAUTH only. Space-delimited OAuth scopes.
*   `externalCredentialName` (_string_) EXISTING\_EC only. The developer name of the referenced External Credential.