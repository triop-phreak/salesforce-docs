---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ab6842b0b89639aa54d97bcfb08af86e60ae28bc33913c83e5e3e2b606e5036
title: "Example: Manage REST API Connections"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/api-catalog/api-catalog-connectapi/guides/manage-rest-api-connections.md
canonical_url: https://developer.salesforce.com/docs/platform/api-catalog-connectapi/guide/manage-rest-api-connections.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b719dd941cdca46e65513b47fae99c1f0ec209e87f45a51010159d30872af25
products:
  - Salesforce Platform
---
# Example: Manage REST API Connections

This example lists the connections for a REST API version, retrieves one connection, updates a MuleSoft Anypoint connection, and deletes a nondefault MuleSoft Anypoint connection. You can view connections for REST APIs from any supported source. You can update and delete connections only for MuleSoft Anypoint REST APIs.

For the corresponding UI workflow, see [Create and Manage Connections for Your APIs](https://help.salesforce.com/s/articleView?id=platform.api_catalog_create_connections_for_apis.htm&type=5).

## 1. List REST API Version Connections

`GET /api-catalog/rest-apis/ANYPOINT:order-management-api/versions/v2/connections`

List the connections for a REST API version. Sources without connections return an empty list.

Response:

```json
{
  "connections": [
    {
      "id": "0CnB000000000001AAA",
      "uniqueName": "OrderManagementProduction",
      "label": "Order Management Production",
      "description": "Connects to the production Order Management API instance.",
      "status": "ACTIVE",
      "isDefault": true,
      "namedCredentialId": "0XA000000000001AAA",
      "namedCredentialName": "OrderManagementProduction",
      "externalCredentialId": "0XG000000000001AAA",
      "externalCredentialName": "OrderManagementEC",
      "externalCredentialLabel": "Order Management External Credential",
      "permissionSetId": "0PS000000000001AAA",
      "permissionSetName": "OrderManagementApiAccess",
      "externalServiceRegistrationId": "0JH000000000001AAA",
      "slaTierId": "production-tier",
      "activatedActions": 3
    },
    {
      "id": "0CnB000000000002AAA",
      "uniqueName": "OrderManagementSandbox",
      "label": "Order Management Sandbox",
      "description": "Connects to the sandbox Order Management API instance.",
      "status": "ACTIVE",
      "isDefault": false,
      "namedCredentialId": "0XA000000000002AAA",
      "namedCredentialName": "OrderManagementSandbox",
      "externalCredentialId": "0XG000000000002AAA",
      "externalCredentialName": "OrderManagementSandboxEC",
      "externalCredentialLabel": "Order Management Sandbox External Credential",
      "permissionSetId": "0PS000000000002AAA",
      "permissionSetName": "OrderManagementSandboxAccess",
      "externalServiceRegistrationId": "0JH000000000002AAA",
      "slaTierId": "sandbox-tier",
      "activatedActions": 0
    }
  ]
}
```

Save the connection `id` that you want to inspect. In this example, use `0CnB000000000002AAA`.

## 2. Get Connection Details

`GET /api-catalog/rest-apis/ANYPOINT:order-management-api/versions/v2/connections/0CnB000000000002AAA`

Retrieve details for the selected connection.

Response:

```json
{
  "id": "0CnB000000000002AAA",
  "uniqueName": "OrderManagementSandbox",
  "label": "Order Management Sandbox",
  "description": "Connects to the sandbox Order Management API instance.",
  "status": "ACTIVE",
  "isDefault": false,
  "namedCredentialId": "0XA000000000002AAA",
  "namedCredentialName": "OrderManagementSandbox",
  "externalCredentialId": "0XG000000000002AAA",
  "externalCredentialName": "OrderManagementSandboxEC",
  "externalCredentialLabel": "Order Management Sandbox External Credential",
  "permissionSetId": "0PS000000000002AAA",
  "permissionSetName": "OrderManagementSandboxAccess",
  "externalServiceRegistrationId": "0JH000000000002AAA",
  "slaTierId": "sandbox-tier",
  "activatedActions": 0
}
```

Connection responses include metadata for the underlying named credential, external credential, permission set, and external service registration. They don't include secrets.

Before users can run activated API actions, assign the connection's permission set to them according to your organization's standards.

## 3. Update a MuleSoft Anypoint Connection

`PATCH /api-catalog/rest-apis/ANYPOINT:order-management-api/versions/v2/connections/0CnB000000000002AAA`

Update the label, description, SLA tier, or external credential for a MuleSoft Anypoint connection. You can't change the connection name, REST API version, source, or destination instance.

To use a different destination instance, create another connection for the REST API version.

This operation uses partial-update semantics. Omitted, null, or blank fields keep their current values, and you can't clear a field through this request.

Request body:

```json
{
  "label": "Order Management Sandbox (Updated)",
  "description": "Connects to the updated sandbox Order Management API instance.",
  "slaTierId": "sandbox-tier"
}
```

Response:

```json
{
  "id": "0CnB000000000002AAA",
  "uniqueName": "OrderManagementSandbox",
  "label": "Order Management Sandbox (Updated)",
  "description": "Connects to the updated sandbox Order Management API instance.",
  "status": "ACTIVE",
  "isDefault": false,
  "namedCredentialId": "0XA000000000002AAA",
  "namedCredentialName": "OrderManagementSandbox",
  "externalCredentialId": "0XG000000000002AAA",
  "externalCredentialName": "OrderManagementSandboxEC",
  "externalCredentialLabel": "Order Management Sandbox External Credential",
  "permissionSetId": "0PS000000000002AAA",
  "permissionSetName": "OrderManagementSandboxAccess",
  "externalServiceRegistrationId": "0JH000000000002AAA",
  "slaTierId": "sandbox-tier",
  "activatedActions": 0
}
```

If you update the label or description for a connection that requires manual approval, Salesforce reevaluates its access status. An approved connection can return to pending approval.

## 4. Delete a Nondefault MuleSoft Anypoint Connection

`DELETE /api-catalog/rest-apis/ANYPOINT:order-management-api/versions/v2/connections/0CnB000000000002AAA`

Delete the selected unused, nondefault connection. This operation is supported only for MuleSoft Anypoint connections. You can't delete the default connection. Set another connection as the default before deleting it.

Response:

```http
204 No Content
```

The delete operation isn't idempotent. A second request for the same connection returns `404`. Cleanup of the underlying credentials and permission set isn't atomic.
