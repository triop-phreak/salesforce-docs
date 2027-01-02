---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87e2beea867f015dcfadb1a1461f9f1c8781081dd2d4af8f13ba6d8f41925cca
title: "Example: Browse REST APIs"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/api-catalog/api-catalog-connectapi/guides/browse-rest-apis.md
canonical_url: https://developer.salesforce.com/docs/platform/api-catalog-connectapi/guide/browse-rest-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 192bb4b08dd41c2e45beffc6230d2501e8c0115c6cb2d713f2aaa848b125be15
products:
  - Salesforce Platform
---
# Example: Browse REST APIs

This example lists the REST APIs in your API catalog, then retrieves the details, versions, and operations for one API. Use these steps to browse REST APIs through the API Catalog Connect REST API without knowing an API's source.

For the corresponding UI workflow, see [View APIs in API Catalog](https://help.salesforce.com/s/articleView?id=platform.api_catalog_view_apis.htm&type=5).

## 1. List REST APIs

`GET /api-catalog/rest-apis`

List REST APIs from all supported sources. Each API includes an `id` that you use to retrieve its details and versions.

To list APIs from one source, add the optional `source` query parameter. For example, use `source=ANYPOINT` to list MuleSoft Anypoint APIs.

Response:

```json
{
  "restApis": [
    {
      "id": "ANYPOINT:order-management-api",
      "source": "ANYPOINT",
      "label": "Order Management API",
      "description": "Manages customer orders and fulfillment."
    },
    {
      "id": "APEX_REST:OrderStatusApi",
      "source": "APEX_REST",
      "label": "Order Status API",
      "description": "Returns order status and shipment details."
    }
  ]
}
```

Save the `id` for the REST API that you want to inspect. In this example, use `ANYPOINT:order-management-api`.

## 2. Get REST API Details

`GET /api-catalog/rest-apis/ANYPOINT:order-management-api`

Retrieve details for the selected REST API.

Response:

```json
{
  "id": "ANYPOINT:order-management-api",
  "source": "ANYPOINT",
  "label": "Order Management API",
  "description": "Manages customer orders and fulfillment."
}
```

## 3. List REST API Versions

`GET /api-catalog/rest-apis/ANYPOINT:order-management-api/versions`

Retrieve the versions available for the REST API. Each version includes an `id` that you use to retrieve the version details and operations.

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

Save the version `id` that you want to inspect. In this example, use `v2`.

## 4. Get REST API Version Details

`GET /api-catalog/rest-apis/ANYPOINT:order-management-api/versions/v2`

Retrieve details for the selected REST API version.

Response:

```json
{
  "id": "v2",
  "restApiId": "ANYPOINT:order-management-api",
  "source": "ANYPOINT",
  "label": "Order Management API v2",
  "description": "Current version of the Order Management API.",
  "version": "2.0.0",
  "externalSourceIdentifier": "order-management-api:2.0.0",
  "developerName": "OrderManagementApiV2"
}
```

## 5. List REST API Version Operations

`GET /api-catalog/rest-apis/ANYPOINT:order-management-api/versions/v2/operations`

Retrieve the operations for the selected REST API version. Review the operation name, HTTP method, and resource path to understand the available API functionality.

Response:

```json
{
  "apiVersionOperations": [
    {
      "id": "getOrder",
      "name": "getOrder",
      "method": "GET",
      "description": "Gets an order by ID.",
      "resource": "/orders/{orderId}",
      "isActive": true
    },
    {
      "id": "createOrder",
      "name": "createOrder",
      "method": "POST",
      "description": "Creates an order.",
      "resource": "/orders",
      "isActive": true
    }
  ]
}
```

Use the REST API ID and version ID returned by the REST API resources in subsequent requests. These IDs aren't interchangeable with IDs returned by `/api-catalog/apis`.
