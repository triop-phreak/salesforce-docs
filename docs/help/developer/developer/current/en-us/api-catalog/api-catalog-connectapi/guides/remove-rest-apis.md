---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6d3dfb40e7b074431a300bf0f7733e0fbc791db5b5ed92d44251e527f2f6c22
title: "Example: Remove REST APIs and Versions from API Catalog"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/api-catalog/api-catalog-connectapi/guides/remove-rest-apis.md
canonical_url: https://developer.salesforce.com/docs/platform/api-catalog-connectapi/guide/remove-rest-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 181e0a5ae1fd34d74106af74a5e5965a8d44ca253fb0c2018b938a1321f50d76
products:
  - Salesforce Platform
---
# Example: Remove REST APIs and Versions from API Catalog

This example removes a REST API version and an entire REST API from API Catalog. Removing an API or version removes its catalog registration. It doesn't delete the underlying API from its source system. For example, removing a MuleSoft Anypoint API from API Catalog doesn't delete it from Anypoint Exchange.

You can remove REST APIs and versions from API Catalog for MuleSoft Anypoint, Heroku, Apex REST, Aura Enabled methods, External Services, and Commerce sources. To remove a Named Query API, use Setup. Requests to remove APIs or versions from other sources return `400`.

For the corresponding UI workflow, see [Remove APIs from API Catalog](https://help.salesforce.com/s/articleView?id=platform.api_catalog_remove_apis.htm&type=5).

Before removing an API or version, remove its actions from Salesforce automations and deactivate its actions in API Catalog. An API or version that is in use, for example by an agent action, can't be removed.

## 1. List REST API Versions

`GET /api-catalog/rest-apis/ANYPOINT:order-management-api/versions`

List the REST API versions to identify the version that you want to remove.

Response:

```json
{
  "restApiVersions": [
    {
      "id": "v2",
      "restApiId": "ANYPOINT:order-management-api",
      "source": "ANYPOINT",
      "label": "Order Management API v2",
      "description": "Current version of the Order Management API.",
      "version": "2.0.0",
      "externalSourceIdentifier": "order-management-api:2.0.0",
      "developerName": "OrderManagementApiV2"
    },
    {
      "id": "v1",
      "restApiId": "ANYPOINT:order-management-api",
      "source": "ANYPOINT",
      "label": "Order Management API v1",
      "description": "Previous version of the Order Management API.",
      "version": "1.0.0",
      "externalSourceIdentifier": "order-management-api:1.0.0",
      "developerName": "OrderManagementApiV1"
    }
  ]
}
```

In this example, remove version `v1` and retain version `v2`.

## 2. Remove a REST API Version from API Catalog

`DELETE /api-catalog/rest-apis/ANYPOINT:order-management-api/versions/v1`

Remove the selected REST API version and its registration from API Catalog. The underlying API version remains in Anypoint Exchange.

Response:

```http
204 No Content
```

For MuleSoft Anypoint APIs, remove the Anypoint Exchange tags that make the API eligible to sync, such as `sf-api-catalog` and `sf-api-topic`. Otherwise, API Catalog adds the API version again during the next sync.

## 3. Remove an Entire REST API from API Catalog

`DELETE /api-catalog/rest-apis/ANYPOINT:order-management-api`

Remove the REST API, all its versions, and their catalog registrations. The underlying API remains in its source system.

Response:

```http
204 No Content
```

For External Services APIs, removing the API from API Catalog also removes it from the External Services page.

## 4. Handle Unsupported Sources

The remove operations support these sources:

- `ANYPOINT`
- `HEROKU`
- `APEX_REST`
- `AURA_ENABLED`
- `EXTERNAL_SERVICE`
- `COMMERCE`

To remove a `NAMED_QUERY` API, use Setup. Requests to remove an API or version from a source that isn't supported return `400`.

For example, this request attempts to remove a Connect API from API Catalog:

`DELETE /api-catalog/rest-apis/CONNECT:chatter-api`

Response:

```http
400 Bad Request
```

The remove operations aren't idempotent. A second request for the same API or version returns `404`.
