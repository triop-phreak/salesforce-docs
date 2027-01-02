---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db3a8bd8d0805040f95599c2258bcb9e4296ed4fbe5189969a17a826f18a244b
title: AM Admin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/references/generated-api-specs/am-admin.md
canonical_url: https://developer.salesforce.com/docs/commerce/commerce-api/references/am-admin
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb12c5b9b8f13c945600b923ef6844389eefd7e60113b43bcd78cd556b4ddbb4
products:
  - B2C Commerce
---
AM Admin

# AM Admin

[Download API specification](https://developer.salesforce.com/static/commercecloud/commerce-api/am-admin/am-admin-oas-v1-public.yaml)

## API Overview

The Account Manager Admin API provides endpoints for managing users within an Account Manager organization in Salesforce Commerce Cloud.

This API is intended for callers that have been assigned the Account Administrator role (`account-admin`). The caller may be either a user or an API client — what matters is that the token's principal holds the required role assignment, regardless of which OAuth grant type was used to obtain the token.

### Scope

This API currently covers user management operations within a single Account Manager organization. Organization-level settings and the organization role and permission catalogs are read-only through this API; they are managed elsewhere and exposed here to support user management workflows (for example, to inform callers about password policies, or to discover `roleId` and `permissionKey` values for filtering and assignment).

### Key Features

#### Organization (read-only)

*   Retrieve Account Manager organization settings relevant for user management, including password policy and user lifecycle settings.
*   List the organization's role catalog or retrieve a single role by `roleId`.
*   List the organization's permission catalog or retrieve a single permission by `permissionKey`.

#### Users

*   Create a new user. The user starts in the `pending` state and receives an invitation to activate their account and set a password.
*   List users in an Account Manager organization (with optional filters by `roleId`, `email`, `activationState`, and `permissionKey`) or retrieve a single user's profile and state, optionally including roles, directly granted permissions, or both.
*   Incrementally update a user's profile fields (first name, last name, display name).
*   Reset a user. This returns the user to the `pending` state, clears the password, and re-triggers the invitation flow, while preserving assigned roles and directly granted permissions.
*   Deactivate a user — moves the user to the `deactivated` state. Reversible via reset.
*   Unlock a user — clears an account lock so the user can log in again.
*   Delete a user — permanently and irreversibly deletes a user record.

#### Roles and permissions

*   Discover the organization's role and permission catalogs.
*   Assign a role to a user, or remove a role from a user.
*   Retrieve the roles assigned to a user, and the roles that can be assigned.
*   Directly grant a permission to a user, optionally with initial resources, or remove a directly granted permission.
*   Add a resource to a directly granted permission, or remove one.
*   Retrieve the permissions directly granted to a user (with their resources), the permissions that can be directly granted, and, through a resource-centric, user-level view, the resources currently granted or available to be granted to a user.

### Use Cases

*   **User provisioning and lifecycle management** — create, configure, and update users programmatically; deactivate inactive users; permanently delete users when needed.
*   **Role and direct permission administration** — programmatically manage role assignments, directly granted permissions, and the resources granted on directly granted permissions.
*   **Compliance and auditing** — programmatically review the organization's role and permission catalogs, then review user accounts, their states, their role assignments, and their directly granted permissions to identify the origin of each grant.

### Authentication

This API requires a valid OAuth 2.0 bearer token issued by Account Manager, representing either a user or an API client. The `AmOAuth2` security scheme declares two flows for obtaining it: client credentials (for an API client) and authorization code (for a user), both issuing tokens from `https://account.demandware.com/dwsso/oauth2/access_token`. Authorization is **role-based, not scope-based**: unlike the `sfcc.*` OAuth scopes most SCAPI services use, the authorization decision is made against the role assignments of the token's principal.

*   **Role** — the caller must have a role assignment that grants the required user-management permissions. The Account Administrator role (`account-admin`) bundles the permissions needed for every endpoint in this API and is the intended role for integration clients.
*   **`401 Unauthorized`** — the request carries no bearer token, or the token is invalid or expired. Obtain a fresh token and retry.
*   **`403 Forbidden`** — the caller is authenticated, but the caller's role assignment does not grant the permission required for the operation.
*   **`404 Not Found`** — an entity addressed in the request path does not exist, or the caller lacks access to it. The two cases are deliberately indistinguishable (existence-hiding); the error response variant documented on each operation (for example, `OrganizationNotFoundErrorResponse` or `UserNotFoundErrorResponse`) indicates which path segment failed to resolve. Filter query parameter values never produce `404` (see Filtering with Query Parameters).

### Authorization Model

The API exposes a permission-centric authorization model for the users you manage through it: a user's effective authorization is the union of the permissions they hold via role assignment and the permissions directly granted to them. This section covers what a caller can assign to a target user; for what the caller's own token needs, see Authentication.

#### Concepts

| Concept | What it is | Identifier | Notes |
| --- | --- | --- | --- |
| Permission | The atomic unit of authorization, belonging to a `service` | `key` (path: `permissionKey`) | May be constrained to resources, see below |
| Resource | A specific object that a permission can be constrained to, such as a B2C Commerce instance or all sandbox instances in a realm | `ref` (path: `resourceRef`) | `type` discriminates resource kinds and is open-ended. Treat unknown types as opaque |
| Role | A bundle of permissions | `id` (path: `roleId`) | Every user assigned the same role receives the same permissions |
| User | The target principal whose authorization is being managed | `id` (path: `userId`) | Holds permissions via role assignment, direct grant, or both |

*   **Permission keys** are stable and lowercase snake\_case, for example `read_user`, `write_user`, `ecom_user`, or `cc_admin`. Services include, for example, `am`, `bm`, and `cc`.
*   **Resource constraints**: a permission's `allowedResourceTypes` lists the kinds of resources it can be constrained by, for example `b2c_instance` or `b2c_realm_sandboxes`. A permission whose `allowedResourceTypes` is empty is unconstrained. An example resource is the B2C Commerce instance `abcd_dev`, or all sandbox instances of the realm `abcd`.
*   **Roles carry no resources**: resources can't be pinned to a role's permissions. Per-user resource customization is therefore done through direct permission grants, not through roles.

#### How a user acquires permissions

| Path | Grants | Per-user resources | Manage with | Read with |
| --- | --- | --- | --- | --- |
| Role assignment | Every permission bundled by the role | No | `assignRoleToUser`, `removeRoleFromUser` | `getRolesForUser` |
| Direct grant | A single permission | Yes, chosen per user | `grantPermissionToUser`, `removePermissionFromUser` | `getPermissionsForUser`, `getResourcesForUser` |

*   Add or remove resources on a directly granted permission with `grantResourceToPermissionForUser` and `removeResourceFromPermissionForUser`.
*   Direct grants are independent of role-derived grants and are the mechanism for per-user resource customization.
*   Removing a role leaves direct grants untouched: if a permission is held both via a role and via a direct grant, only the role-derived contribution is removed, and the user keeps the permission.

#### Grantability rules

*   Only permissions for services other than Account Manager can be directly granted. Account Manager service permissions can be assigned only through roles, so per-user resource customization isn't available for them.
*   Not every directly grantable permission belongs to a role. Some permissions can only be conferred through direct grant.
*   The set of directly grantable permissions may grow over time without a breaking change (see Compatibility and API Evolution).
*   Directly granting a permission to a user currently requires the same authorization as assigning a role to that user.

#### Current and candidate sets

Each user-scoped listing endpoint returns either what the user currently holds or what could still be granted, selected with a state query parameter (`assignmentState` for roles, `grantState` for permissions and resources).

| Endpoint | Selector | Current holdings (default) | Candidates | Shape |
| --- | --- | --- | --- | --- |
| `getRolesForUser` | `assignmentState` | `assigned` | `assignable` | One entry per role |
| `getPermissionsForUser` | `grantState` | `granted` | `grantable` | One entry per permission; `granted` entries include their resources |
| `getResourcesForUser` | `grantState` | `granted` | `grantable` | One entry per resource, aggregated across the permissions that confer it; narrow with `permissionKey` |

*   The `assignable`/`grantable` sets are **server-computed**: the intersection of the caller's grant authority, the target user's eligibility, the catalog, and what is not already assigned or directly granted. They return strictly the candidates available for the next grant.
*   Permissions held only via a role are not returned as `granted`, but can still appear as `grantable`, since they can be supplemented with a direct grant. For resources, exclusion applies per (resource, permission) pair: a resource already granted through one permission can still appear as `grantable` for another permission that could confer it.
*   Omit the selector, or pass `assigned`/`granted`, to retrieve current holdings.
*   The organization-level `getRoles`/`getPermissions` catalogs accept no state selector: they return every role and permission that exists for the organization, without assignment or grant state, paged with `offset` and `limit`.
*   To obtain `ref` values for resource grants, call `getResourcesForUser` with `grantState=grantable` (see Resource References).

### Resource References

A resource reference (`ref` on a `Resource`, `resourceRef` as a path parameter on the directly granted permission endpoints) identifies a resource for use in the permission-scoped grant and removal endpoints. The `ref` is the resource's stable, permission-independent identifier. Resource references are opaque strings. Clients must not make any assumptions about their internal structure or encoding. The format may change in the future without notice.

To obtain valid resource references, use `GET /organizations/{organizationId}/users/{userId}/resources` with `grantState=grantable`, which returns `ref` values for all resources that can be granted (along with the `permissionKeys` that could confer each). Use these values verbatim in resource-grant and resource-removal requests.

### Important: Account Manager Organization vs ECOM Organization

This API works with **Account Manager organizations**, which are structurally different from ECOM organizations:

*   **Account Manager organization ID**: UUID format (e.g., `5ed0988a-30e5-4d1d-92f5-0ae1f38762ae`). This ID can be retrieved from the Account Manager UI under your organization's settings.
*   **ECOM organization ID**: Prefixed format (e.g., `f_ecom_zzxy_prd`)

Ensure you use the Account Manager UUID format when calling these endpoints.

### Rate Limiting

All endpoints are subject to rate limiting. Successful and rate-limited responses include the following headers so callers can adapt:

*   `x-ratelimit-limit` — the rate limit(s) applied to the request, following the `RateLimit` HTTP field format ([RFC draft](https://datatracker.ietf.org/doc/id/draft-polli-ratelimit-headers-03.html)), for example `400, 400;w=60` (400 requests per 60-second window)
*   `x-ratelimit-remaining` — requests remaining in the current window
*   `x-ratelimit-reset` — seconds remaining until the current window resets

When a request is rate-limited the response uses status code `429 Too Many Requests` with a Problem Details body ([RFC 7807](https://www.rfc-editor.org/info/rfc7807/)) — inspect the headers and retry after `x-ratelimit-reset` seconds.

### Filtering with Query Parameters

Query parameters on list endpoints act as filters. When a filter value is well-formed but matches no rows — including the case where it references an entity that does not exist — the response is `200 OK` with an empty `data[]`. This is intentional: filter results report which rows match the predicate and do not disclose whether a referenced entity exists. `404 Not Found` is reserved for path identifiers (for example, when the organization in the URL does not exist). Malformed filter values are rejected with `400 Bad Request`.

Unless documented otherwise on a specific parameter, filter query parameters are single-valued; repeating the same parameter (`?email=a&email=b`) is rejected with `400 Bad Request`.

### Embedding extra attributes with `expand`

Some read endpoints accept an optional `expand` query parameter (`?expand=<value>[,<value>...]`) that embeds related sub-resources directly on the response document, sparing the caller a follow-up request per sub-resource. A requested field carries the same representation as its dedicated sub-resource endpoint; a field that is not requested is omitted from the response entirely rather than returned empty. See the `expand` parameter on the relevant endpoint for the values it accepts.

An unrecognized `expand` token is rejected with `400 Bad Request`. Action and mutation endpoints (such as `resetUser`, `deactivateUser`, `unlockUser`, `createUser`, and `updateUser`) do not accept `expand` — they return the affected resource as a receipt, not a read view.

### Compatibility and API Evolution

This API distinguishes two kinds of backward compatibility, and guarantees only the first within a major version:

*   **Wire compatibility** (guaranteed) — the on-the-wire HTTP contract that an integration depends on at runtime: existing request shapes continue to be accepted, and existing response fields continue to be returned with the same meaning. A correctly written client that ignores unrecognized response fields keeps working without changes. The API may evolve additively within a major version while preserving this guarantee — for example, adding a new optional response field, accepting a new optional request parameter, introducing a new endpoint, adding a value to an open-ended (non-enumerated) string field, or adding a new error or status response to an existing operation. Clients must therefore tolerate unknown response fields and unknown values of open-ended fields rather than rejecting them.
    
    Error and status responses are not an exhaustive contract. Within a major version, an operation may begin returning additional error or status codes not previously documented — for example, when a new server-side validation is introduced. Per [RFC 9110](https://www.rfc-editor.org/info/rfc9110/), a client must understand the _class_ of a status code (from its first digit) and treat an unrecognized code as the generic code of that class (e.g. an unknown 4xx as `400 Bad Request`). Clients must therefore have a fallback path for status codes and error `type` values they do not explicitly handle, rather than failing on the unexpected response. Consumers who generate typed clients may still need to regenerate to surface a newly documented response, as described below.
    
*   **Generated-client source compatibility** (not guaranteed) — whether code generated from this specification (typed models and client SDKs produced by an OpenAPI generator) continues to compile without changes. Additive, wire-compatible changes can still alter the generated source: a new field appears on a model, or an operation's response schema is narrowed to a new, more specific type. Consumers who generate typed clients from the specification should expect to regenerate and recompile when adopting a new minor revision, and should not treat regeneration-required changes as breaking.
    

Changes that break wire compatibility — removing or renaming a response field, making an optional request parameter required, removing an endpoint, or changing the meaning of an existing field — are reserved for a new major version.

### Best Practices

1.  **Use the right identifier format**: Account Manager organization, user, and role identifiers are UUIDs (not the ECOM `f_ecom_*` format). Permissions are identified by their stable, lowercase snake\_case `key` (for example, `ecom_user`), not by a UUID.
2.  **Use PATCH** for incremental updates. Don't attempt to change `activationState` through PATCH. Instead, use the dedicated action endpoints. Role assignments and directly granted permissions are also managed through dedicated endpoints, not through PATCH.
3.  **Respect user lifecycle**: deactivate a user before deleting; only users in the `deactivated` state can be deleted.
4.  **Handle rate limits**: back off according to the `x-ratelimit-reset` header (seconds remaining until window reset) when you receive a `429`.
5.  **Handle errors gracefully**: errors follow the RFC 7807 Problem Details format; use the `title`, `type`, and `detail` fields to drive client behavior. Always include a fallback for status codes and `type` values you don't explicitly handle, because new ones may be added within a major version (see Compatibility and API Evolution).
6.  **Treat resource references as opaque**: when granting or removing resources, always use the `ref` values returned by the API. Never construct or parse resource references. The internal format may change without notice.
7.  **Use direct permission grants for per-user resource customization**: resource constraints can't be configured on a role's permissions, so use a direct permission grant when a single user needs specific resources attached to a permission.

**Version:** 1.0.0

## Servers

*   `https://{shortCode}.api.commercecloud.salesforce.com/merchant/am-admin/v1`
    *   `shortCode (default 123456gf)`

## Security

*   `AmOAuth2` (oauth2)
    
    OAuth 2.0 bearer token issued by Account Manager. The token may represent either a user or an API client.
    
    **Authorization is role-based, not scope-based.** Account Manager does not gate access on OAuth scopes. The authorization decision is made against the roles assigned to the bearer's principal (user or API client). The Account Administrator role (`account-admin`) is the intended role for integration clients calling this API. Callers with a missing or invalid bearer token receive `401 Unauthorized`; callers that are authenticated but not authorized receive `403 Forbidden`.
    
    *   OAuth flow clientCredentials (tokenUrl: https://account.demandware.com/dwsso/oauth2/access\_token)
    *   OAuth flow authorizationCode (authorizationUrl: https://account.demandware.com/dwsso/oauth2/authorize, tokenUrl: https://account.demandware.com/dwsso/oauth2/access\_token, refreshUrl: https://account.demandware.com/dwsso/oauth2/access\_token)

## Operations

### GET Get Account Manager organization

`GET /organizations/{organizationId}`

Operation ID: `getOrganization`. Security: AmOAuth2.

Retrieves Account Manager organization information relevant for user management tasks.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    

#### Responses

*   **200** Successfully retrieved Account Manager organization information
    
    Media type: `application/json`. Schema: `Organization`.
    
    _Example: OrganizationResponse_ Account Manager organization details
    
    Example of a successful retrieval of Account Manager organization information
    
    ```
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "name": "Acme Corporation",
      "passwordMinLength": 12,
      "passwordHistorySize": 4,
      "passwordExpiration": "P90D",
      "inactiveUserAutoDeactivate": false,
      "inactiveUserDuration": "P90D",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "lastModifiedAt": "2024-10-14T14:20:00.000Z"
    }
    ```
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example: BadRequestErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/bad-request",
      "detail": "The request is invalid: 'limit' 'Value must be a positive integer.'.",
      "title": "Bad Request"
    }
    ```
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
    _Example: UndefinedParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/undefined-parameter",
      "detail": "Parameter 'unknownParam' is not defined in the API specification.",
      "title": "Undefined Parameter"
    }
    ```
    
    _Example: UndefinedQueryParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/undefined-query-parameter",
      "detail": "Found query parameter(s) not defined in the schema: 'unknownParam'",
      "title": "Undefined Query Parameter"
    }
    ```
    
    _Example: InvalidParameterTypeErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-parameter-type",
      "detail": "Parameter 'limit' has wrong data type: expected 'integer' but received 'string'.",
      "title": "Invalid Parameter Type"
    }
    ```
    
    _Example: InvalidParameterConstraintsErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-parameter-constraints",
      "detail": "One or more parameters violate constraints.",
      "title": "Invalid Parameter Constraints"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **404** Account Manager organization not found.
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse`.
    
    _Example: OrganizationNotFoundErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/organization-not-found",
      "detail": "Account Manager organization with ID '5ed0988a-30e5-4d1d-92f5-0ae1f38762ae' does not exist.",
      "title": "Organization Not Found"
    }
    ```
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/rate-limit-exceeded",
      "title": "Rate Limit Exceeded",
      "detail": "You have exceeded the allowed number of requests per minute. Please retry after the rate limit window resets."
    }
    ```
    

### GET Get all roles of an Account Manager organization

`GET /organizations/{organizationId}/roles`

Operation ID: `getRoles`. Security: AmOAuth2.

Retrieves a paginated list of all roles in the specified Account Manager organization's catalog. Each entry is catalog metadata only (`id`, `name`) and doesn't include a user's assignment state. Results are returned in a stable server-defined order.

Use the returned `id` values to filter users (`getUsers?roleId=`) or to assign a role to a user. This catalog is independent of any particular user. Use `GET .../users/{userId}/roles` to retrieve a user's assigned or assignable roles.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    
*   `limit` (query, integer (int32)) Number of records to retrieve per request. Must be between 1 (minimum) and 1000 (maximum). Defaults to 25.  
    Default: `25`. Minimum: 1. Maximum: 1000.
*   `offset` (query, integer (int32)) Used to retrieve the results based on a particular resource offset.  
    Default: `0`. Minimum: 0.

#### Responses

*   **200** Successfully retrieved the list of roles
    
    Media type: `application/json`. Schema: `Roles`.
    
    _Example: RolesListResponse_ Successful role catalog list retrieval
    
    Example paginated response body returning a page of organization catalog roles.
    
    ```
    {
      "limit": 25,
      "offset": 0,
      "total": 4,
      "data": [
        {
          "id": "7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c",
          "name": "User Administrator"
        },
        {
          "id": "b8d4e7f1-2c5a-4b9e-8d3f-6a1c4e2b7f0d",
          "name": "API Administrator"
        },
        {
          "id": "d1f4a7c9-3e2b-4a6d-8c5f-1b9e0a2d7c3e",
          "name": "Reports Administrator"
        },
        {
          "id": "c5e3a8d4-7b2f-4c1e-9d6a-5b3f8c2e0a4d",
          "name": "Account Administrator"
        }
      ]
    }
    ```
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **403** The caller is authenticated but not authorized — the caller's role assignment does not include the permission required for this operation. Authorization is role-based; see the security scheme description for details.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Forbidden_ Permission denied
    
    Example error returned when the caller is authenticated but not authorized to perform the requested operation. Authorization is role-based; ensure the caller (user or API client) has a role that grants access to this endpoint.
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access is denied"
    }
    ```
    
*   **404** Account Manager organization not found.
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    

### GET Get a single role from an Account Manager organization catalog

`GET /organizations/{organizationId}/roles/{roleId}`

Operation ID: `getRole`. Security: AmOAuth2.

Retrieves catalog metadata for a single role in the specified Account Manager organization. Returns `404 Not Found` when the role doesn't exist in the catalog. The response is catalog metadata only and doesn't include a user's assignment state.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    
*   `roleId` (path, string (uuid), required) The unique identifier of the Account Manager role in UUID format.  
    Example: `7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c`.
    
    _Example_
    
    ```
    7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c
    ```
    

#### Responses

*   **200** Successfully retrieved the role
    
    Media type: `application/json`. Schema: `Role`.
    
    _Example: RoleResponse_ Successful single role catalog retrieval
    
    Example response body returning one organization catalog role.
    
    ```
    {
      "id": "7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c",
      "name": "User Administrator"
    }
    ```
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **403** The caller is authenticated but not authorized — the caller's role assignment does not include the permission required for this operation. Authorization is role-based; see the security scheme description for details.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Forbidden_ Permission denied
    
    Example error returned when the caller is authenticated but not authorized to perform the requested operation. Authorization is role-based; ensure the caller (user or API client) has a role that grants access to this endpoint.
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access is denied"
    }
    ```
    
*   **404**
    
    The role does not exist in the organization catalog, or one of the addressed entities (organization or role) is not accessible to the caller. The cases are deliberately indistinguishable to the caller (existence-hiding), and the response body type signals which path segment failed to resolve:
    
    *   `OrganizationNotFoundErrorResponse` — the organization does not exist, or the caller lacks access to it.
    *   `RoleNotFoundErrorResponse` — the organization is accessible, but the specified role does not exist in the catalog.
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse | RoleNotFoundErrorResponse`.
    
    One of: `OrganizationNotFoundErrorResponse`, `RoleNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
    _Example: RoleNotFoundErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/role-not-found",
      "detail": "Role with ID '7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c' does not exist in Account Manager organization '5ed0988a-30e5-4d1d-92f5-0ae1f38762ae'.",
      "title": "Role Not Found"
    }
    ```
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    

### GET Get all permissions of an Account Manager organization

`GET /organizations/{organizationId}/permissions`

Operation ID: `getPermissions`. Security: AmOAuth2.

Retrieves a paginated list of all permissions in the specified Account Manager organization's catalog. Each entry is catalog metadata only (`key`, `name`, `service`, `allowedResourceTypes`) and doesn't include `resources` granted to a user or a user's grant state. Results are returned in a stable server-defined order.

Use the returned `key` values to address a permission on a user. This catalog is independent of any particular user. Use `GET .../users/{userId}/permissions` to retrieve a user's directly granted or grantable permissions.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    
*   `limit` (query, integer (int32)) Number of records to retrieve per request. Must be between 1 (minimum) and 1000 (maximum). Defaults to 25.  
    Default: `25`. Minimum: 1. Maximum: 1000.
*   `offset` (query, integer (int32)) Used to retrieve the results based on a particular resource offset.  
    Default: `0`. Minimum: 0.

#### Responses

*   **200** Successfully retrieved the list of permissions
    
    Media type: `application/json`. Schema: `Permissions`.
    
    _Example: PermissionsListResponse_ Successful permission catalog list retrieval
    
    Example paginated response body returning a page of organization catalog permissions.
    
    ```
    {
      "limit": 25,
      "offset": 0,
      "total": 4,
      "data": [
        {
          "key": "ecom_user",
          "name": "Business Manager User",
          "service": "bm",
          "allowedResourceTypes": [
            "b2c_instance",
            "b2c_realm_sandboxes"
          ]
        },
        {
          "key": "cc_admin",
          "name": "Control Center Administrator",
          "service": "cc",
          "allowedResourceTypes": []
        },
        {
          "key": "read_user",
          "name": "Read User",
          "service": "am",
          "allowedResourceTypes": []
        },
        {
          "key": "logcenter_user",
          "name": "Log Center User",
          "service": "logcenter",
          "allowedResourceTypes": [
            "b2c_instance",
            "b2c_realm_sandboxes"
          ]
        }
      ]
    }
    ```
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **403** The caller is authenticated but not authorized — the caller's role assignment does not include the permission required for this operation. Authorization is role-based; see the security scheme description for details.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Forbidden_ Permission denied
    
    Example error returned when the caller is authenticated but not authorized to perform the requested operation. Authorization is role-based; ensure the caller (user or API client) has a role that grants access to this endpoint.
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access is denied"
    }
    ```
    
*   **404** Account Manager organization not found.
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    

### GET Get a single permission from an Account Manager organization catalog

`GET /organizations/{organizationId}/permissions/{permissionKey}`

Operation ID: `getPermission`. Security: AmOAuth2.

Retrieves catalog metadata for a single permission in the specified Account Manager organization. Returns `404 Not Found` when the permission doesn't exist in the catalog. The response is catalog metadata only and doesn't include `resources` granted to a user or a user's grant state.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    
*   `permissionKey` (path, PermissionKey, required) The stable, unique identifier (`key`) of an Account Manager permission, normalized to lowercase snake\_case.
    
    _Example_
    
    ```
    ecom_user
    ```
    

#### Responses

*   **200** Successfully retrieved the permission
    
    Media type: `application/json`. Schema: `Permission`.
    
    _Example: PermissionResponse_ Successful single permission catalog retrieval
    
    Example response body returning one organization catalog permission.
    
    ```
    {
      "key": "ecom_user",
      "name": "Business Manager User",
      "service": "bm",
      "allowedResourceTypes": [
        "b2c_instance",
        "b2c_realm_sandboxes"
      ]
    }
    ```
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **403** The caller is authenticated but not authorized — the caller's role assignment does not include the permission required for this operation. Authorization is role-based; see the security scheme description for details.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Forbidden_ Permission denied
    
    Example error returned when the caller is authenticated but not authorized to perform the requested operation. Authorization is role-based; ensure the caller (user or API client) has a role that grants access to this endpoint.
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access is denied"
    }
    ```
    
*   **404**
    
    The permission does not exist in the organization catalog, or one of the addressed entities (organization or permission) is not accessible to the caller. The cases are deliberately indistinguishable to the caller (existence-hiding), and the response body type signals which path segment failed to resolve:
    
    *   `OrganizationNotFoundErrorResponse` — the organization does not exist, or the caller lacks access to it.
    *   `PermissionNotFoundErrorResponse` — the organization is accessible, but the specified permission does not exist in the catalog.
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse | PermissionNotFoundErrorResponse`.
    
    One of: `OrganizationNotFoundErrorResponse`, `PermissionNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
    _Example: PermissionNotFoundErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/permission-not-found",
      "detail": "Permission with key 'ecom_user' does not exist.",
      "title": "Permission Not Found"
    }
    ```
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    

### GET Get all users of an Account Manager organization

`GET /organizations/{organizationId}/users`

Operation ID: `getUsers`. Security: AmOAuth2.

Retrieves a paginated list of all users within the specified Account Manager organization. Optionally filter by any combination of `email` (exact, case-insensitive), `activationState`, `roleId`, and `permissionKey` (users holding that permission via a role or a direct grant). If you specify multiple filters, they compose with AND semantics. Sort results by using the `orderBy` query parameter (a comma-separated list of attributes). Append `:asc` (ascending) or `:desc` (descending) to an attribute to set the direction, which defaults to ascending.

Optionally embed each user's roles, directly granted permissions, or both by using the `expand` query parameter (for example, `?expand=roles,permissions`), avoiding a follow-up call per user to the `/roles` or `/permissions` sub-resource.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    
*   `email` (query, string (email)) Filter users by an exact, case-insensitive email match. Email addresses are globally unique, so the result contains at most one user. A well-formed value that matches no user (including an email that does not exist in this organization) yields `200 OK` with an empty `data[]`. Repeating this query parameter (`?email=a&email=b`) is rejected with `400 Bad Request`.  
    Minimum length: 5. Maximum length: 254. Example: `jane.doe@example.com`.
*   `activationState` (query, UserActivationState) Filter users by activation state. When provided, only users currently in the specified state are returned. Repeating this query parameter (`?activationState=pending&activationState=active`) is rejected with `400 Bad Request`.
*   `roleId` (query, string (uuid)) Filter users by a specific role UUID. When provided, only users with this role assigned will be returned. If no role with the given ID exists, the response is `200 OK` with an empty `data[]`. Repeating this query parameter (`?roleId=A&roleId=B`) is rejected with `400 Bad Request`.  
    Example: `7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c`.
*   `permissionKey` (query, PermissionKey) Filter users by a specific permission `key`. When provided, only users who hold this permission — whether via an assigned role or a direct grant — are returned. A well-formed `key` that no user holds (including a key that does not exist in this organization) yields `200 OK` with an empty `data[]`. Repeating this query parameter (`?permissionKey=a&permissionKey=b`) is rejected with `400 Bad Request`.
*   `orderBy` (query, array of string, style: form, explode: false) Attributes to order the user list by, in priority order, applied left to right. Field names use snake\_case to match the SCAPI style: `first_name` sorts by the `firstName` property, `last_name` by `lastName`, `email` by `email`, `created_at` by `createdAt`, `last_logged_in_at` by `lastLoggedInAt`. Append `:asc` or `:desc` to set the direction; when the suffix is omitted, `:asc` is assumed.  
    Items: Allowed values: `email`, `email:asc`, `email:desc`, `first_name`, `first_name:asc`, `first_name:desc`, `last_name`, `last_name:asc`, `last_name:desc`, `created_at`, `created_at:asc`, `created_at:desc`, `last_logged_in_at`, `last_logged_in_at:asc`, `last_logged_in_at:desc`. Example: `first_name:desc`. Default: `[ "email" ]`. Maximum items: 5.
    
    _Example_
    
    ```
    [
      "last_name",
      "first_name:desc"
    ]
    ```
    
*   `expand` (query, array of string, style: form, explode: false)
    
    Optionally embeds a user's roles, directly granted permissions, or both on the user document(s), avoiding a follow-up call per user to the `/roles` or `/permissions` sub-resource for the common "list users together with their roles" use case. Accepts one or more of:
    
    *   `roles` — adds a `roles` array, in the same representation returned by `GET .../users/{userId}/roles`, for the roles currently assigned to the user.
    *   `permissions` — adds a `permissions` array, in the same representation returned by `GET .../users/{userId}/permissions`, for the permissions currently granted directly to the user, mirroring that sub-resource's `granted` semantics: permissions held only via role assignments are not included; retrieve the user's roles via `/roles` to see role-derived permissions.
    
    A requested field is an empty array (`[]`) when the user has no matching roles or permissions; a field that is not requested is omitted from the response entirely rather than returned empty. An unrecognized token is rejected with `400 Bad Request`.
    
      
    Items: Allowed values: `roles`, `permissions`. Example: `roles`.
    
    _Example_
    
    ```
    [
      "roles",
      "permissions"
    ]
    ```
    
*   `limit` (query, integer (int32)) Number of records to retrieve per request. Must be between 1 (minimum) and 1000 (maximum). Defaults to 25.  
    Default: `25`. Minimum: 1. Maximum: 1000.
*   `offset` (query, integer (int32)) Used to retrieve the results based on a particular resource offset.  
    Default: `0`. Minimum: 0.

#### Responses

*   **200** Successfully retrieved the list of users
    
    Media type: `application/json`. Schema: `Users`.
    
    _Example: UsersListResponse_ Successful user list retrieval
    
    Example paginated response body returning a page of users.
    
    ```
    {
      "limit": 25,
      "offset": 0,
      "total": 121243,
      "data": [
        {
          "id": "a7f3e2c1-4b5a-4789-8123-456789abcdef",
          "email": "john.doe@example.com",
          "firstName": "John",
          "lastName": "Doe",
          "displayName": "John Doe",
          "activationState": "active",
          "locked": false,
          "lastLoggedInAt": "2026-04-15",
          "passwordExpiresAt": "2026-07-15T00:00:00.000Z",
          "passwordModifiedAt": "2026-01-15T14:20:00.000Z",
          "deactivatedAt": null,
          "createdAt": "2025-12-01T09:00:00.000Z",
          "lastModifiedAt": "2026-04-10T15:45:00.000Z"
        },
        {
          "id": "d8e5f4a3-7c8d-9012-3456-789012cdef01",
          "email": "jane.smith@example.com",
          "firstName": "Jane",
          "lastName": "Smith",
          "displayName": "Jane S.",
          "activationState": "active",
          "locked": false,
          "lastLoggedInAt": "2026-04-19",
          "passwordExpiresAt": "2026-08-20T00:00:00.000Z",
          "passwordModifiedAt": "2026-02-20T11:30:00.000Z",
          "deactivatedAt": null,
          "createdAt": "2026-01-10T08:15:00.000Z",
          "lastModifiedAt": "2026-04-18T10:20:00.000Z"
        },
        {
          "id": "e9f6a5b4-8d9e-0123-4567-890123defab0",
          "email": "mike.johnson@example.com",
          "firstName": "Mike",
          "lastName": "Johnson",
          "displayName": "Mike Johnson",
          "activationState": "pending",
          "locked": false,
          "lastLoggedInAt": null,
          "passwordExpiresAt": null,
          "passwordModifiedAt": null,
          "deactivatedAt": null,
          "createdAt": "2026-04-18T16:00:00.000Z",
          "lastModifiedAt": "2026-04-18T16:00:00.000Z"
        }
      ]
    }
    ```
    
    _Example: RoleFilteredUsersResponse_ Filtered user list by role
    
    Example paginated response body returning a page of users filtered by a specific role ID.
    
    ```
    {
      "limit": 25,
      "offset": 0,
      "total": 842,
      "data": [
        {
          "id": "a7f3e2c1-4b5a-4789-8123-456789abcdef",
          "email": "john.doe@example.com",
          "firstName": "John",
          "lastName": "Doe",
          "displayName": "John Doe",
          "activationState": "active",
          "locked": false,
          "lastLoggedInAt": "2026-04-15",
          "passwordExpiresAt": "2026-07-15T00:00:00.000Z",
          "passwordModifiedAt": "2026-01-15T14:20:00.000Z",
          "deactivatedAt": null,
          "createdAt": "2025-12-01T09:00:00.000Z",
          "lastModifiedAt": "2026-04-10T15:45:00.000Z"
        },
        {
          "id": "a2b8c7d6-0f1e-2345-6789-012345fedcba",
          "email": "sarah.connor@example.com",
          "firstName": "Sarah",
          "lastName": "Connor",
          "displayName": "Sarah Connor",
          "activationState": "active",
          "locked": false,
          "lastLoggedInAt": "2026-04-19",
          "passwordExpiresAt": "2026-09-01T00:00:00.000Z",
          "passwordModifiedAt": "2026-03-01T13:45:00.000Z",
          "deactivatedAt": null,
          "createdAt": "2025-11-15T12:30:00.000Z",
          "lastModifiedAt": "2026-04-19T09:15:00.000Z"
        }
      ]
    }
    ```
    
    _Example: PermissionFilteredUsersResponse_ Filtered user list by permission
    
    Example paginated response body returning a page of users filtered by a specific permission `key` (`?permissionKey=ecom_user`) — the union of users who hold that permission via an assigned role and those granted it directly.
    
    ```
    {
      "limit": 25,
      "offset": 0,
      "total": 37,
      "data": [
        {
          "id": "a7f3e2c1-4b5a-4789-8123-456789abcdef",
          "email": "john.doe@example.com",
          "firstName": "John",
          "lastName": "Doe",
          "displayName": "John Doe",
          "activationState": "active",
          "locked": false,
          "lastLoggedInAt": "2026-04-15",
          "passwordExpiresAt": "2026-07-15T00:00:00.000Z",
          "passwordModifiedAt": "2026-01-15T14:20:00.000Z",
          "deactivatedAt": null,
          "createdAt": "2025-12-01T09:00:00.000Z",
          "lastModifiedAt": "2026-04-10T15:45:00.000Z"
        },
        {
          "id": "c4d5e6f7-8a9b-0c1d-2e3f-4a5b6c7d8e9f",
          "email": "mia.wong@example.com",
          "firstName": "Mia",
          "lastName": "Wong",
          "displayName": "Mia Wong",
          "activationState": "active",
          "locked": false,
          "lastLoggedInAt": "2026-04-18",
          "passwordExpiresAt": "2026-08-20T00:00:00.000Z",
          "passwordModifiedAt": "2026-02-20T10:05:00.000Z",
          "deactivatedAt": null,
          "createdAt": "2025-10-05T08:15:00.000Z",
          "lastModifiedAt": "2026-04-18T11:30:00.000Z"
        }
      ]
    }
    ```
    
    _Example: UsersListExpandRolesResponse_ User list with expanded roles
    
    Example paginated response body returned for `?expand=roles`. Each user carries a `roles` array in the same representation returned by `GET .../users/{userId}/roles`.
    
    ```
    {
      "limit": 2,
      "offset": 0,
      "total": 2,
      "data": [
        {
          "id": "a7f3e2c1-4b5a-4789-8123-456789abcdef",
          "email": "john.doe@example.com",
          "firstName": "John",
          "lastName": "Doe",
          "displayName": "John Doe",
          "activationState": "active",
          "locked": false,
          "lastLoggedInAt": "2026-04-15",
          "passwordExpiresAt": "2026-07-15T00:00:00.000Z",
          "passwordModifiedAt": "2026-01-15T14:20:00.000Z",
          "deactivatedAt": null,
          "createdAt": "2025-12-01T09:00:00.000Z",
          "lastModifiedAt": "2026-04-10T15:45:00.000Z",
          "roles": [
            {
              "id": "7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c",
              "name": "User Administrator",
              "assignmentState": "assigned"
            }
          ]
        },
        {
          "id": "e9f6a5b4-8d9e-0123-4567-890123defab0",
          "email": "mike.johnson@example.com",
          "firstName": "Mike",
          "lastName": "Johnson",
          "displayName": "Mike Johnson",
          "activationState": "pending",
          "locked": false,
          "lastLoggedInAt": null,
          "passwordExpiresAt": null,
          "passwordModifiedAt": null,
          "deactivatedAt": null,
          "createdAt": "2026-04-18T16:00:00.000Z",
          "lastModifiedAt": "2026-04-18T16:00:00.000Z",
          "roles": []
        }
      ]
    }
    ```
    
    _Example: UsersListExpandPermissionsResponse_ User list with expanded directly granted permissions
    
    Example paginated response body returned for `?expand=permissions`. Each user carries a `permissions` array, in the same representation returned by `GET .../users/{userId}/permissions`, for their directly granted permissions only (role-derived permissions are not included).
    
    ```
    {
      "limit": 2,
      "offset": 0,
      "total": 2,
      "data": [
        {
          "id": "a7f3e2c1-4b5a-4789-8123-456789abcdef",
          "email": "john.doe@example.com",
          "firstName": "John",
          "lastName": "Doe",
          "displayName": "John Doe",
          "activationState": "active",
          "locked": false,
          "lastLoggedInAt": "2026-04-15",
          "passwordExpiresAt": "2026-07-15T00:00:00.000Z",
          "passwordModifiedAt": "2026-01-15T14:20:00.000Z",
          "deactivatedAt": null,
          "createdAt": "2025-12-01T09:00:00.000Z",
          "lastModifiedAt": "2026-04-10T15:45:00.000Z",
          "permissions": [
            {
              "key": "ecom_user",
              "name": "Business Manager User",
              "service": "bm",
              "allowedResourceTypes": [
                "b2c_instance",
                "b2c_realm_sandboxes"
              ],
              "grantState": "granted",
              "resources": [
                {
                  "ref": "YjJjX2luc3RhbmNlOnd4eXpfcHJk",
                  "id": "wxyz_prd",
                  "type": "b2c_instance"
                }
              ]
            }
          ]
        },
        {
          "id": "e9f6a5b4-8d9e-0123-4567-890123defab0",
          "email": "mike.johnson@example.com",
          "firstName": "Mike",
          "lastName": "Johnson",
          "displayName": "Mike Johnson",
          "activationState": "pending",
          "locked": false,
          "lastLoggedInAt": null,
          "passwordExpiresAt": null,
          "passwordModifiedAt": null,
          "deactivatedAt": null,
          "createdAt": "2026-04-18T16:00:00.000Z",
          "lastModifiedAt": "2026-04-18T16:00:00.000Z",
          "permissions": []
        }
      ]
    }
    ```
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **403** The caller is authenticated but not authorized — the caller's role assignment does not include the permission required for this operation. Authorization is role-based; see the security scheme description for details.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Forbidden_ Permission denied
    
    Example error returned when the caller is authenticated but not authorized to perform the requested operation. Authorization is role-based; ensure the caller (user or API client) has a role that grants access to this endpoint.
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access is denied"
    }
    ```
    
*   **404** Account Manager organization not found.
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    

### POST Create a user in an Account Manager organization

`POST /organizations/{organizationId}/users`

Operation ID: `createUser`. Security: AmOAuth2.

Creates a new user within the specified Account Manager organization. The provided email address also serves as the user's login identifier. Newly created users start in the `pending` state and receive an invitation to activate their account and set a password before they can log in.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    

#### Request body (required)

The user to be created in the Account Manager organization.

Media type: `application/json`. Schema: `UserCreateRequest`.

_Example: MinimalUserRequest_ Minimal user creation request

Minimal payload with only the required fields. The email also serves as the user's login identifier.

```
{
  "email": "jane.doe@example.com",
  "lastName": "Doe"
}
```

_Example: FullUserRequest_ Full user creation request

Full payload including all optional profile fields (no role assignments).

```
{
  "email": "jane.doe@example.com",
  "firstName": "Jane",
  "lastName": "Doe",
  "displayName": "Jane D."
}
```

#### Responses

*   **201** User successfully created
    
    Headers:
    
    *   `Location` (string) The URI of the newly created user.  
        Maximum length: 2048. Example: `/merchant/am-admin/v1/organizations/5ed0988a-30e5-4d1d-92f5-0ae1f38762ae/users/a7f3e2c1-4b5a-4789-8123-456789abcdef`.
    
    Media type: `application/json`. Schema: `User`.
    
    _Example: UserCreatedResponse_ Newly created user
    
    Example of a successfully created user. The user is in `pending` state until activation.
    
    ```
    {
      "id": "a7f3e2c1-4b5a-4789-8123-456789abcdef",
      "email": "jane.doe@example.com",
      "firstName": "Jane",
      "lastName": "Doe",
      "displayName": "Jane Doe",
      "activationState": "pending",
      "locked": false,
      "lastLoggedInAt": null,
      "passwordExpiresAt": null,
      "passwordModifiedAt": null,
      "deactivatedAt": null,
      "createdAt": "2026-04-20T11:00:00.000Z",
      "lastModifiedAt": "2026-04-20T11:00:00.000Z"
    }
    ```
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **403** The caller is authenticated but not authorized — the caller's role assignment does not include the permission required for this operation. Authorization is role-based; see the security scheme description for details.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Forbidden_ Permission denied
    
    Example error returned when the caller is authenticated but not authorized to perform the requested operation. Authorization is role-based; ensure the caller (user or API client) has a role that grants access to this endpoint.
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access is denied"
    }
    ```
    
*   **404** Account Manager organization not found.
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
*   **409** A user with the given email already exists. Email addresses are unique across all organizations.
    
    Media type: `application/problem+json`. Schema: `UserAlreadyExistsErrorResponse`.
    
    _Example: UserAlreadyExistsErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/user-already-exists",
      "detail": "A user with email 'jane.doe@example.com' already exists.",
      "title": "User Already Exists"
    }
    ```
    
*   **422** The user creation request is well-formed but one or more fields fail server-side semantic validation. The `violations` array of the response identifies each offending field.
    
    Media type: `application/problem+json`. Schema: `InvalidUserCreateErrorResponse`.
    
    _Example: InvalidUserCreateErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-user-create",
      "detail": "One or more fields in the user creation request failed semantic validation.",
      "title": "Invalid User Create"
    }
    ```
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
*   **503** Account Manager is running in Maintenance Mode. In this mode the system is read-only; write operations are rejected until maintenance is complete. Retry after a brief delay or inspect platform status for the expected maintenance window duration.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: MaintenanceMode_ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    
    ```
    {
      "title": "Service Unavailable",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/service-unavailable",
      "detail": "Account Manager is currently in Maintenance Mode. The system is read-only; write operations are not available. Please retry after maintenance is complete."
    }
    ```
    

### GET Get information about an Account Manager user

`GET /organizations/{organizationId}/users/{userId}`

Operation ID: `getUser`. Security: AmOAuth2.

Retrieves detailed information about a specific user within the specified Account Manager organization, covering the user's profile and state. To include the user's role assignments and directly granted permissions in the response, use the `expand` query parameter (for example, `?expand=roles,permissions`). This approach avoids follow-up calls to `/roles` or `/permissions`.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    
*   `userId` (path, string (uuid), required) The unique identifier of the Account Manager user in UUID format.  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
    
    _Example_
    
    ```
    a7f3e2c1-4b5a-4789-8123-456789abcdef
    ```
    
*   `expand` (query, array of string, style: form, explode: false)
    
    Optionally embeds a user's roles, directly granted permissions, or both on the user document(s), avoiding a follow-up call per user to the `/roles` or `/permissions` sub-resource for the common "list users together with their roles" use case. Accepts one or more of:
    
    *   `roles` — adds a `roles` array, in the same representation returned by `GET .../users/{userId}/roles`, for the roles currently assigned to the user.
    *   `permissions` — adds a `permissions` array, in the same representation returned by `GET .../users/{userId}/permissions`, for the permissions currently granted directly to the user, mirroring that sub-resource's `granted` semantics: permissions held only via role assignments are not included; retrieve the user's roles via `/roles` to see role-derived permissions.
    
    A requested field is an empty array (`[]`) when the user has no matching roles or permissions; a field that is not requested is omitted from the response entirely rather than returned empty. An unrecognized token is rejected with `400 Bad Request`.
    
      
    Items: Allowed values: `roles`, `permissions`. Example: `roles`.
    
    _Example_
    
    ```
    [
      "roles",
      "permissions"
    ]
    ```
    

#### Responses

*   **200** Successfully retrieved user information
    
    Media type: `application/json`. Schema: `User`.
    
    _Example: UserResponse_ Single Account Manager user details
    
    Example of a successful retrieval of a single Account Manager user.
    
    ```
    {
      "id": "a7f3e2c1-4b5a-4789-8123-456789abcdef",
      "email": "john.doe@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "displayName": "John Doe",
      "activationState": "active",
      "locked": false,
      "lastLoggedInAt": "2026-04-15",
      "passwordExpiresAt": "2026-07-15T00:00:00.000Z",
      "passwordModifiedAt": "2026-01-15T14:20:00.000Z",
      "deactivatedAt": null,
      "createdAt": "2025-12-01T09:00:00.000Z",
      "lastModifiedAt": "2026-04-10T15:45:00.000Z"
    }
    ```
    
    _Example: UserExpandRolesResponse_ Single user with expanded roles
    
    Example of a single user response returned for `?expand=roles`. The `roles` array, in the same representation returned by `GET .../users/{userId}/roles`, carries the user's currently assigned roles.
    
    ```
    {
      "id": "a7f3e2c1-4b5a-4789-8123-456789abcdef",
      "email": "john.doe@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "displayName": "John Doe",
      "activationState": "active",
      "locked": false,
      "lastLoggedInAt": "2026-04-15",
      "passwordExpiresAt": "2026-07-15T00:00:00.000Z",
      "passwordModifiedAt": "2026-01-15T14:20:00.000Z",
      "deactivatedAt": null,
      "createdAt": "2025-12-01T09:00:00.000Z",
      "lastModifiedAt": "2026-04-10T15:45:00.000Z",
      "roles": [
        {
          "id": "7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c",
          "name": "User Administrator",
          "assignmentState": "assigned"
        },
        {
          "id": "b8d4e7f1-2c5a-4b9e-8d3f-6a1c4e2b7f0d",
          "name": "API Administrator",
          "assignmentState": "assigned"
        }
      ]
    }
    ```
    
    _Example: UserExpandPermissionsResponse_ Single user with expanded directly granted permissions
    
    Example of a single user response returned for `?expand=permissions`. The `permissions` array, in the same representation returned by `GET .../users/{userId}/permissions`, carries the permissions currently granted directly to the user (role-derived permissions are not included).
    
    ```
    {
      "id": "a7f3e2c1-4b5a-4789-8123-456789abcdef",
      "email": "john.doe@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "displayName": "John Doe",
      "activationState": "active",
      "locked": false,
      "lastLoggedInAt": "2026-04-15",
      "passwordExpiresAt": "2026-07-15T00:00:00.000Z",
      "passwordModifiedAt": "2026-01-15T14:20:00.000Z",
      "deactivatedAt": null,
      "createdAt": "2025-12-01T09:00:00.000Z",
      "lastModifiedAt": "2026-04-10T15:45:00.000Z",
      "permissions": [
        {
          "key": "ecom_user",
          "name": "Business Manager User",
          "service": "bm",
          "allowedResourceTypes": [
            "b2c_instance",
            "b2c_realm_sandboxes"
          ],
          "grantState": "granted",
          "resources": [
            {
              "ref": "YjJjX2luc3RhbmNlOnd4eXpfcHJk",
              "id": "wxyz_prd",
              "type": "b2c_instance"
            }
          ]
        }
      ]
    }
    ```
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **404**
    
    The user or organization does not exist, or the caller lacks access to it. The two cases are deliberately indistinguishable to the caller (existence-hiding), and the response body type signals which path segment failed to resolve:
    
    *   `OrganizationNotFoundErrorResponse` — the specified Account Manager organization does not exist, or the caller lacks access to it.
    *   `UserNotFoundErrorResponse` — the organization is accessible, but the specified user does not exist within it, or is not visible to the caller (per-user visibility may vary with the caller's role).
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse | UserNotFoundErrorResponse`.
    
    One of: `OrganizationNotFoundErrorResponse`, `UserNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
    _Example: UserNotFoundErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/user-not-found",
      "detail": "User with ID 'a7f3e2c1-4b5a-4789-8123-456789abcdef' does not exist in Account Manager organization '5ed0988a-30e5-4d1d-92f5-0ae1f38762ae'.",
      "title": "User Not Found"
    }
    ```
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    

### DELETE Delete an Account Manager user

`DELETE /organizations/{organizationId}/users/{userId}`

Operation ID: `deleteUser`. Security: AmOAuth2.

Permanently and irreversibly deletes the specified user record along with all related data (role assignments, directly granted permissions and their resources, and any other user-scoped data).

**Preconditions**

*   The user must be in the `deactivated` state. Users can be moved to `deactivated` state via the `deactivate` action endpoint. Attempting to delete a user in `pending` or `active` state will be rejected with a 409 Conflict.

**Irreversibility** This operation is permanent. To temporarily remove a user's access, use the `deactivate` action endpoint instead — that transition is reversible via `reset`, while a delete cannot be undone.

**Audit history** Operational audit records related to this user are retained separately according to platform audit policy and are not affected by this deletion.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    
*   `userId` (path, string (uuid), required) The unique identifier of the Account Manager user in UUID format.  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
    
    _Example_
    
    ```
    a7f3e2c1-4b5a-4789-8123-456789abcdef
    ```
    

#### Responses

*   **200** User successfully deleted.
    
    Media type: `application/json`. Schema: `UserDeletionResult`.
    
    _Example: UserDeletedResponse_ User after deletion
    
    Example confirmation payload returned after a user has been permanently deleted. Contains the time at which the deletion completed.
    
    ```
    {
      "deletedAt": "2026-04-23T11:30:00.000Z"
    }
    ```
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **403** The caller is authenticated but not authorized — the caller's role assignment does not include the permission required for this operation. Authorization is role-based; see the security scheme description for details.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Forbidden_ Permission denied
    
    Example error returned when the caller is authenticated but not authorized to perform the requested operation. Authorization is role-based; ensure the caller (user or API client) has a role that grants access to this endpoint.
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access is denied"
    }
    ```
    
*   **404**
    
    The user or organization does not exist, or the caller lacks access to it. The two cases are deliberately indistinguishable to the caller (existence-hiding), and the response body type signals which path segment failed to resolve:
    
    *   `OrganizationNotFoundErrorResponse` — the specified Account Manager organization does not exist, or the caller lacks access to it.
    *   `UserNotFoundErrorResponse` — the organization is accessible, but the specified user does not exist within it, or is not visible to the caller (per-user visibility may vary with the caller's role).
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse | UserNotFoundErrorResponse`.
    
    One of: `OrganizationNotFoundErrorResponse`, `UserNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
    _Example UserNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/users/{userId} 404 response._
    
*   **409** The user is not in the `deactivated` state and cannot be deleted.
    
    Media type: `application/problem+json`. Schema: `UserNotDeactivatedErrorResponse`.
    
    _Example: UserNotDeactivatedErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/user-not-deactivated",
      "detail": "User with ID 'a7f3e2c1-4b5a-4789-8123-456789abcdef' is in activationState 'active' and cannot be deleted. Only users in activationState 'deactivated' may be deleted.",
      "title": "User Not Deactivated"
    }
    ```
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
*   **503** Account Manager is running in Maintenance Mode. In this mode the system is read-only; write operations are rejected until maintenance is complete. Retry after a brief delay or inspect platform status for the expected maintenance window duration.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example MaintenanceMode: same as POST /organizations/{organizationId}/users 503 response._ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    
    _Example: MaintenanceMode_ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    

### PATCH Incrementally update an Account Manager user

`PATCH /organizations/{organizationId}/users/{userId}`

Operation ID: `updateUser`. Security: AmOAuth2.

Incrementally updates the specified user's profile fields. Only fields present in the request payload are modified; fields explicitly set to `null` are cleared (where permitted). Passing `null` for `displayName` does not clear it; the server resets `displayName` to the default derived from `firstName` and `lastName` (joined by a single space, or just `lastName` when `firstName` is not set).

Don't use this endpoint for:

*   `email` updates (immutable; also serves as the user's login identifier)
*   `activationState` or `locked` (use the `reset`, `deactivate` and `delete` endpoints)
*   role assignments (use the role-assignment endpoints)
*   directly granted permissions (use the permission-grant endpoints)

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    
*   `userId` (path, string (uuid), required) The unique identifier of the Account Manager user in UUID format.  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
    
    _Example_
    
    ```
    a7f3e2c1-4b5a-4789-8123-456789abcdef
    ```
    

#### Request body (required)

The user fields to update.

Media type: `application/json`. Schema: `UserUpdateRequest`.

_Example: UpdateName_ Update name fields

Updates the user's first and last name; all other fields are left unchanged.

```
{
  "firstName": "Jane",
  "lastName": "Smith"
}
```

_Example: UpdateDisplayName_ Update display name

Updates the user's display name; all other fields are left unchanged.

```
{
  "displayName": "Jane S."
}
```

_Example: ResetDisplayNameToDefault_ Reset display name to default

Resets the user's `displayName` to the server-derived default (`firstName` and `lastName` joined by a single space, or just `lastName` when `firstName` is not set) by passing `null`. Fields not present in the payload remain unchanged.

```
{
  "displayName": null
}
```

#### Responses

*   **200** The user was successfully updated; the response body contains the updated user.
    
    Media type: `application/json`. Schema: `User`.
    
    _Example UserResponse: same as GET /organizations/{organizationId}/users/{userId} 200 response._ Single Account Manager user details
    
    Example of a successful retrieval of a single Account Manager user.
    
    _Example: UserResponse_ Single Account Manager user details
    
    Example of a successful retrieval of a single Account Manager user.
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **403** The caller is authenticated but not authorized — the caller's role assignment does not include the permission required for this operation. Authorization is role-based; see the security scheme description for details.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Forbidden_ Permission denied
    
    Example error returned when the caller is authenticated but not authorized to perform the requested operation. Authorization is role-based; ensure the caller (user or API client) has a role that grants access to this endpoint.
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access is denied"
    }
    ```
    
*   **404**
    
    The user or organization does not exist, or the caller lacks access to it. The two cases are deliberately indistinguishable to the caller (existence-hiding), and the response body type signals which path segment failed to resolve:
    
    *   `OrganizationNotFoundErrorResponse` — the specified Account Manager organization does not exist, or the caller lacks access to it.
    *   `UserNotFoundErrorResponse` — the organization is accessible, but the specified user does not exist within it, or is not visible to the caller (per-user visibility may vary with the caller's role).
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse | UserNotFoundErrorResponse`.
    
    One of: `OrganizationNotFoundErrorResponse`, `UserNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
    _Example UserNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/users/{userId} 404 response._
    
*   **422** The user update request is well-formed but one or more fields cannot be modified through this endpoint (such as `email`, `activationState`, or `locked`), or otherwise fail server-side semantic validation. The `violations` array of the response identifies each offending field.
    
    Media type: `application/problem+json`. Schema: `InvalidUserUpdateErrorResponse`.
    
    _Example: InvalidUserUpdateErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-user-update",
      "detail": "One or more fields in the user update request cannot be modified through this endpoint.",
      "title": "Invalid User Update"
    }
    ```
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
*   **503** Account Manager is running in Maintenance Mode. In this mode the system is read-only; write operations are rejected until maintenance is complete. Retry after a brief delay or inspect platform status for the expected maintenance window duration.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example MaintenanceMode: same as POST /organizations/{organizationId}/users 503 response._ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    
    _Example: MaintenanceMode_ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    

### GET Get roles for an Account Manager user

`GET /organizations/{organizationId}/users/{userId}/roles`

Operation ID: `getRolesForUser`. Security: AmOAuth2.

Returns the specified user's roles. By default (`assignmentState` omitted) the response contains the roles currently assigned to the user. Set `assignmentState=assignable` to instead return the server-computed set of roles the calling administrator can assign to this user and that are not already assigned.

Role assignments don't support per-user resource customization. To supplement a role's permissions with per-user resources, grant the permission directly with `grantPermissionToUser` and include the resources in the request. To add resources later, use `grantResourceToPermissionForUser`.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    
*   `userId` (path, string (uuid), required) The unique identifier of the Account Manager user in UUID format.  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
    
    _Example_
    
    ```
    a7f3e2c1-4b5a-4789-8123-456789abcdef
    ```
    
*   `assignmentState` (query, object) Selects which set of the user's roles to return. When omitted, the endpoint returns the roles currently `assigned` to the user. Set to `assignable` to instead return the server-computed set of roles the calling administrator can assign to this user and that are not already assigned (the intersection of the caller's assignment authority, the roles applicable to this user, and roles not currently assigned). Repeating this query parameter (`?assignmentState=assigned&assignmentState=assignable`) is rejected with `400 Bad Request`.  
    Default: `assigned`.

#### Responses

*   **200** Successfully retrieved the user's roles.
    
    Media type: `application/json`. Schema: `UserRoles`.
    
    _Example: AssignedRolesResponse_ A user's assigned roles
    
    Example response showing the roles currently assigned to a user.
    
    ```
    {
      "limit": 2,
      "total": 2,
      "data": [
        {
          "id": "7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c",
          "name": "User Administrator",
          "assignmentState": "assigned"
        },
        {
          "id": "b8d4e7f1-2c5a-4b9e-8d3f-6a1c4e2b7f0d",
          "name": "API Administrator",
          "assignmentState": "assigned"
        }
      ]
    }
    ```
    
    _Example: AssignableRolesResponse_ A user's assignable roles
    
    Example response body showing roles that can be assigned to the user and that are not already assigned (requested via `assignmentState=assignable`).
    
    ```
    {
      "limit": 2,
      "total": 2,
      "data": [
        {
          "id": "d1f4a7c9-3e2b-4a6d-8c5f-1b9e0a2d7c3e",
          "name": "Reports Administrator",
          "assignmentState": "assignable"
        },
        {
          "id": "c5e3a8d4-7b2f-4c1e-9d6a-5b3f8c2e0a4d",
          "name": "Account Administrator",
          "assignmentState": "assignable"
        }
      ]
    }
    ```
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **403** The caller is authenticated but not authorized — the caller's role assignment does not include the permission required for this operation. Authorization is role-based; see the security scheme description for details.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Forbidden_ Permission denied
    
    Example error returned when the caller is authenticated but not authorized to perform the requested operation. Authorization is role-based; ensure the caller (user or API client) has a role that grants access to this endpoint.
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access is denied"
    }
    ```
    
*   **404**
    
    The user or organization does not exist, or the caller lacks access to it. The two cases are deliberately indistinguishable to the caller (existence-hiding), and the response body type signals which path segment failed to resolve:
    
    *   `OrganizationNotFoundErrorResponse` — the specified Account Manager organization does not exist, or the caller lacks access to it.
    *   `UserNotFoundErrorResponse` — the organization is accessible, but the specified user does not exist within it, or is not visible to the caller (per-user visibility may vary with the caller's role).
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse | UserNotFoundErrorResponse`.
    
    One of: `OrganizationNotFoundErrorResponse`, `UserNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
    _Example UserNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/users/{userId} 404 response._
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    

### POST Assign a role to an Account Manager user

`POST /organizations/{organizationId}/users/{userId}/roles`

Operation ID: `assignRoleToUser`. Security: AmOAuth2.

Assigns a single role to the specified user within the Account Manager organization. The role's permissions are determined by the role definition. Resources can't be pinned to those permissions. Customize per-user resources by granting a permission directly to the user through the directly granted permission endpoints.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    
*   `userId` (path, string (uuid), required) The unique identifier of the Account Manager user in UUID format.  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
    
    _Example_
    
    ```
    a7f3e2c1-4b5a-4789-8123-456789abcdef
    ```
    

#### Request body (required)

The role to assign to the user.

Media type: `application/json`. Schema: `RoleAssignmentRequest`.

_Example: RoleAssignment_ Assign a role to a user

Assigns a role to the user. Per-user resource customization is not available on role assignments. Resources can't be pinned to a role's permissions.

```
{
  "id": "7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c"
}
```

#### Responses

*   **201** Role successfully assigned to the user; the response body contains the role assignment.
    
    Headers:
    
    *   `Location` (string) The URI of the newly created role assignment.  
        Maximum length: 2048. Example: `/merchant/am-admin/v1/organizations/5ed0988a-30e5-4d1d-92f5-0ae1f38762ae/users/a7f3e2c1-4b5a-4789-8123-456789abcdef/roles/7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c`.
    
    Media type: `application/json`. Schema: `UserRole`.
    
    _Example: RoleAssignmentResponse_ Successful role assignment
    
    Example response body returned after a role has been successfully assigned.
    
    ```
    {
      "id": "7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c",
      "name": "User Administrator",
      "assignmentState": "assigned"
    }
    ```
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **403** The caller is authenticated but not authorized — the caller's role assignment does not include the permission required for this operation. Authorization is role-based; see the security scheme description for details.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Forbidden_ Permission denied
    
    Example error returned when the caller is authenticated but not authorized to perform the requested operation. Authorization is role-based; ensure the caller (user or API client) has a role that grants access to this endpoint.
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access is denied"
    }
    ```
    
*   **404**
    
    The user or organization does not exist, or the caller lacks access to it. The two cases are deliberately indistinguishable to the caller (existence-hiding), and the response body type signals which path segment failed to resolve:
    
    *   `OrganizationNotFoundErrorResponse` — the specified Account Manager organization does not exist, or the caller lacks access to it.
    *   `UserNotFoundErrorResponse` — the organization is accessible, but the specified user does not exist within it, or is not visible to the caller (per-user visibility may vary with the caller's role).
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse | UserNotFoundErrorResponse`.
    
    One of: `OrganizationNotFoundErrorResponse`, `UserNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
    _Example UserNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/users/{userId} 404 response._
    
*   **409** The role is already assigned to this user.
    
    Media type: `application/problem+json`. Schema: `RoleAlreadyAssignedErrorResponse`.
    
    _Example: RoleAlreadyAssignedErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/role-already-assigned",
      "detail": "Role with ID '7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c' is already assigned to user 'a7f3e2c1-4b5a-4789-8123-456789abcdef'.",
      "title": "Role Already Assigned"
    }
    ```
    
*   **422**
    
    The role assignment request is well-formed but fails server-side validation. The `type` field of the response identifies the specific failure:
    
    *   `role-not-found` — the specified role does not exist in the organization
    *   `invalid-role-assignment` — one or more fields of the role assignment request failed server-side semantic validation
    
    Media type: `application/problem+json`. Schema: `RoleNotFoundForAssignmentErrorResponse | InvalidRoleAssignmentErrorResponse`.
    
    One of: `RoleNotFoundForAssignmentErrorResponse`, `InvalidRoleAssignmentErrorResponse`.
    
    _Example: RoleNotFoundForAssignmentErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/role-not-found-for-assignment",
      "detail": "Role with ID '7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c' does not exist in Account Manager organization '5ed0988a-30e5-4d1d-92f5-0ae1f38762ae'.",
      "title": "Role Not Found For Assignment"
    }
    ```
    
    _Example: InvalidRoleAssignmentErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-role-assignment",
      "detail": "One or more fields in the role assignment request failed semantic validation.",
      "title": "Invalid Role Assignment"
    }
    ```
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
*   **503** Account Manager is running in Maintenance Mode. In this mode the system is read-only; write operations are rejected until maintenance is complete. Retry after a brief delay or inspect platform status for the expected maintenance window duration.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example MaintenanceMode: same as POST /organizations/{organizationId}/users 503 response._ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    
    _Example: MaintenanceMode_ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    

### GET Get a single role assignment for an Account Manager user

`GET /organizations/{organizationId}/users/{userId}/roles/{roleId}`

Operation ID: `getRoleForUser`. Security: AmOAuth2.

Returns a single role assignment for the specified user.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    
*   `userId` (path, string (uuid), required) The unique identifier of the Account Manager user in UUID format.  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
    
    _Example_
    
    ```
    a7f3e2c1-4b5a-4789-8123-456789abcdef
    ```
    
*   `roleId` (path, string (uuid), required) The unique identifier of the Account Manager role in UUID format.  
    Example: `7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c`.
    
    _Example_
    
    ```
    7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c
    ```
    

#### Responses

*   **200** Successfully retrieved the role assignment.
    
    Media type: `application/json`. Schema: `UserRole`.
    
    _Example: RoleAssignmentGetResponse_ Single role assignment
    
    Example response showing a single role assignment for a user.
    
    ```
    {
      "id": "7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c",
      "name": "User Administrator",
      "assignmentState": "assigned"
    }
    ```
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **403** The caller is authenticated but not authorized — the caller's role assignment does not include the permission required for this operation. Authorization is role-based; see the security scheme description for details.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Forbidden_ Permission denied
    
    Example error returned when the caller is authenticated but not authorized to perform the requested operation. Authorization is role-based; ensure the caller (user or API client) has a role that grants access to this endpoint.
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access is denied"
    }
    ```
    
*   **404**
    
    The role assignment does not exist, or one of the addressed resources (organization, user, or assignment) is not accessible to the caller. The cases are deliberately indistinguishable to the caller (existence-hiding), and the response body type signals which path segment failed to resolve:
    
    *   `OrganizationNotFoundErrorResponse` — the organization does not exist, or the caller lacks access to it.
    *   `UserNotFoundErrorResponse` — the user does not exist within the organization, or is not visible to the caller.
    *   `RoleAssignmentNotFoundErrorResponse` — the role is not currently assigned to the user (this also covers the case where the role does not exist at all).
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse | UserNotFoundErrorResponse | RoleAssignmentNotFoundErrorResponse`.
    
    One of: `OrganizationNotFoundErrorResponse`, `UserNotFoundErrorResponse`, `RoleAssignmentNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
    _Example UserNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/users/{userId} 404 response._
    
    _Example: RoleAssignmentNotFoundErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/role-assignment-not-found",
      "detail": "Role with ID '7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c' is not assigned to user 'a7f3e2c1-4b5a-4789-8123-456789abcdef'.",
      "title": "Role Assignment Not Found"
    }
    ```
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    

### DELETE Remove a role from an Account Manager user

`DELETE /organizations/{organizationId}/users/{userId}/roles/{roleId}`

Operation ID: `removeRoleFromUser`. Security: AmOAuth2.

Removes the specified role assignment from the user. This operation doesn't affect the user's directly granted permissions. If the user holds a permission both through the specified role and through a direct grant, the user keeps the permission through the direct grant.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    
*   `userId` (path, string (uuid), required) The unique identifier of the Account Manager user in UUID format.  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
    
    _Example_
    
    ```
    a7f3e2c1-4b5a-4789-8123-456789abcdef
    ```
    
*   `roleId` (path, string (uuid), required) The unique identifier of the Account Manager role in UUID format.  
    Example: `7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c`.
    
    _Example_
    
    ```
    7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c
    ```
    

#### Responses

*   **200** Role assignment successfully removed.
    
    Media type: `application/json`. Schema: `RoleAssignmentRemovalResult`.
    
    _Example: RoleAssignmentRemovedResponse_ Removed role assignment
    
    Example confirmation payload returned after a role assignment has been successfully removed. Direct permission grants are not affected by role removal.
    
    ```
    {
      "deletedAt": "2026-04-23T11:30:00.000Z"
    }
    ```
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **403** The caller is authenticated but not authorized — the caller's role assignment does not include the permission required for this operation. Authorization is role-based; see the security scheme description for details.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Forbidden_ Permission denied
    
    Example error returned when the caller is authenticated but not authorized to perform the requested operation. Authorization is role-based; ensure the caller (user or API client) has a role that grants access to this endpoint.
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access is denied"
    }
    ```
    
*   **404**
    
    The role assignment does not exist, or one of the addressed resources (organization, user, or assignment) is not accessible to the caller. The cases are deliberately indistinguishable to the caller (existence-hiding), and the response body type signals which path segment failed to resolve:
    
    *   `OrganizationNotFoundErrorResponse` — the organization does not exist, or the caller lacks access to it.
    *   `UserNotFoundErrorResponse` — the user does not exist within the organization, or is not visible to the caller.
    *   `RoleAssignmentNotFoundErrorResponse` — the role is not currently assigned to the user (this also covers the case where the role does not exist at all).
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse | UserNotFoundErrorResponse | RoleAssignmentNotFoundErrorResponse`.
    
    One of: `OrganizationNotFoundErrorResponse`, `UserNotFoundErrorResponse`, `RoleAssignmentNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
    _Example UserNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/users/{userId} 404 response._
    
    _Example RoleAssignmentNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/users/{userId}/roles/{roleId} 404 response._
    
*   **422**
    
    The role removal is well-formed but the resulting user fails server-side validation. The `type` field of the response identifies the specific failure:
    
    *   `invalid-role-removal` — one or more fields of the resulting user failed server-side semantic validation
    
    Media type: `application/problem+json`. Schema: `InvalidRoleRemovalErrorResponse`.
    
    _Example: InvalidRoleRemovalErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-role-removal",
      "detail": "One or more fields of the resulting user failed semantic validation after the role was removed.",
      "title": "Invalid Role Removal"
    }
    ```
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
*   **503** Account Manager is running in Maintenance Mode. In this mode the system is read-only; write operations are rejected until maintenance is complete. Retry after a brief delay or inspect platform status for the expected maintenance window duration.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example MaintenanceMode: same as POST /organizations/{organizationId}/users 503 response._ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    
    _Example: MaintenanceMode_ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    

### GET Get directly granted permissions for an Account Manager user

`GET /organizations/{organizationId}/users/{userId}/permissions`

Operation ID: `getPermissionsForUser`. Security: AmOAuth2.

Returns the specified user's directly granted permissions. By default (`grantState` omitted) the response contains the permissions currently granted directly to the user, including the resources granted for each. Set `grantState=grantable` to instead return the server-computed set of permissions the calling administrator can directly grant to this user and that are not already directly granted.

Permissions held by the user only through role assignments are not returned as `granted`. Retrieve the user's roles via the `/roles` endpoint to see role-derived permissions. Such permissions may still appear as `grantable`, since they can be supplemented with a direct grant.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    
*   `userId` (path, string (uuid), required) The unique identifier of the Account Manager user in UUID format.  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
    
    _Example_
    
    ```
    a7f3e2c1-4b5a-4789-8123-456789abcdef
    ```
    
*   `grantState` (query, object) Selects which set of the user's directly granted permissions to return. When omitted, the endpoint returns the permissions currently `granted` directly to the user. Set to `grantable` to instead return the server-computed set of permissions the calling administrator can directly grant to this user and that are not already directly granted (the intersection of the caller's grant authority, the permissions applicable to this user, and permissions not currently directly granted). Repeating this query parameter (`?grantState=granted&grantState=grantable`) is rejected with `400 Bad Request`.  
    Default: `granted`.

#### Responses

*   **200** Successfully retrieved the user's directly granted permissions.
    
    Media type: `application/json`. Schema: `UserPermissions`.
    
    _Example: GrantedPermissionsResponse_ A user's directly granted permissions
    
    Example response showing the permissions directly granted to a user. Permissions held only through role assignments are not included here — retrieve the user's roles via the `/roles` endpoint to see role-derived permissions.
    
    ```
    {
      "limit": 2,
      "total": 2,
      "data": [
        {
          "key": "ecom_user",
          "name": "Business Manager User",
          "service": "bm",
          "allowedResourceTypes": [
            "b2c_instance",
            "b2c_realm_sandboxes"
          ],
          "grantState": "granted",
          "resources": [
            {
              "ref": "YjJjX2luc3RhbmNlOnd4eXpfcHJk",
              "id": "wxyz_prd",
              "type": "b2c_instance"
            }
          ]
        },
        {
          "key": "cc_admin",
          "name": "Control Center Administrator",
          "service": "cc",
          "allowedResourceTypes": [],
          "grantState": "granted"
        }
      ]
    }
    ```
    
    _Example: GrantablePermissionsResponse_ A user's grantable permissions
    
    Example response body showing permissions that can be directly granted to the user and that are not already directly granted (requested via `grantState=grantable`). AM-service permissions are role-only and do not appear in this list.
    
    ```
    {
      "limit": 2,
      "total": 2,
      "data": [
        {
          "key": "logcenter_user",
          "name": "Log Center User",
          "service": "logcenter",
          "allowedResourceTypes": [
            "b2c_instance",
            "b2c_realm_sandboxes"
          ],
          "grantState": "grantable"
        },
        {
          "key": "logcenter_admin",
          "name": "Log Center Administrator",
          "service": "logcenter",
          "allowedResourceTypes": [],
          "grantState": "grantable"
        }
      ]
    }
    ```
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **403** The caller is authenticated but not authorized — the caller's role assignment does not include the permission required for this operation. Authorization is role-based; see the security scheme description for details.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Forbidden_ Permission denied
    
    Example error returned when the caller is authenticated but not authorized to perform the requested operation. Authorization is role-based; ensure the caller (user or API client) has a role that grants access to this endpoint.
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access is denied"
    }
    ```
    
*   **404**
    
    The user or organization does not exist, or the caller lacks access to it. The two cases are deliberately indistinguishable to the caller (existence-hiding), and the response body type signals which path segment failed to resolve:
    
    *   `OrganizationNotFoundErrorResponse` — the specified Account Manager organization does not exist, or the caller lacks access to it.
    *   `UserNotFoundErrorResponse` — the organization is accessible, but the specified user does not exist within it, or is not visible to the caller (per-user visibility may vary with the caller's role).
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse | UserNotFoundErrorResponse`.
    
    One of: `OrganizationNotFoundErrorResponse`, `UserNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
    _Example UserNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/users/{userId} 404 response._
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    

### POST Directly grant a permission to an Account Manager user

`POST /organizations/{organizationId}/users/{userId}/permissions`

Operation ID: `grantPermissionToUser`. Security: AmOAuth2.

Grants a single permission directly to the specified user. Optional initial resources may be provided for permissions whose `allowedResourceTypes` is non-empty. Providing resources for an unconstrained permission is rejected with a 422 `resources-not-allowed-for-permission`. Providing a resource of a type not in the permission's `allowedResourceTypes` is rejected with a 422 `invalid-resource-type-for-permission`. Resources may also be added later through the resource-grant endpoint.

For a constrained permission, granting with no resources (an omitted or empty `resources` array) is permitted: the permission is granted but confers no resource access until resources are added. An empty `resources` array is inert: it does not grant access to all resources of the allowed types.

Direct permission grants are independent of any permissions the user holds through role assignments. A permission held only through a role assignment is not considered directly granted and may still be granted directly through this endpoint, supplementing the role-derived grant with additional resources.

Not every permission is directly grantable. Currently, only permissions of services other than Account Manager are directly grantable; a request to directly grant an Account Manager service permission is rejected with a 422 `permission-not-found`. Additional permissions may become directly grantable over time, so avoid hard-coding which permissions can be directly granted.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    
*   `userId` (path, string (uuid), required) The unique identifier of the Account Manager user in UUID format.  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
    
    _Example_
    
    ```
    a7f3e2c1-4b5a-4789-8123-456789abcdef
    ```
    

#### Request body (required)

The permission (and optional initial resources) to directly grant to the user.

Media type: `application/json`. Schema: `PermissionGrantRequest`.

_Example: PermissionGrantWithResources_ Directly grant a permission with initial resources

Directly grants a permission to a user with two initial resources, each identified by its `ref` as returned by `GET /organizations/{organizationId}/users/{userId}/resources` with `grantState=grantable`.

```
{
  "key": "ecom_user",
  "resources": [
    {
      "ref": "YjJjX2luc3RhbmNlOmFiY2RfZGV2"
    },
    {
      "ref": "YjJjX2luc3RhbmNlOmFiY2RfcHJk"
    }
  ]
}
```

_Example: PermissionGrantWithoutResources_ Directly grant a permission without initial resources

Directly grants a permission to a user. Resources may be added later through the resource-grant endpoint.

```
{
  "key": "ecom_user"
}
```

_Example: UnconstrainedPermissionGrant_ Directly grant an unconstrained permission

Directly grants a permission whose `allowedResourceTypes` is empty. Resources must be omitted; including resources will result in a 422 Unprocessable Entity response.

```
{
  "key": "cc_admin"
}
```

#### Responses

*   **201** Permission successfully granted; the response body contains the permission grant.
    
    Headers:
    
    *   `Location` (string) The URI of the newly created permission grant.  
        Maximum length: 2048. Example: `/merchant/am-admin/v1/organizations/5ed0988a-30e5-4d1d-92f5-0ae1f38762ae/users/a7f3e2c1-4b5a-4789-8123-456789abcdef/permissions/ecom_user`.
    
    Media type: `application/json`. Schema: `UserPermission`.
    
    _Example: PermissionGrantResponse_ Successful direct permission grant
    
    Example response body returned after a permission has been directly granted to a user, with initial resources granted.
    
    ```
    {
      "key": "ecom_user",
      "name": "Business Manager User",
      "service": "bm",
      "allowedResourceTypes": [
        "b2c_instance",
        "b2c_realm_sandboxes"
      ],
      "grantState": "granted",
      "resources": [
        {
          "ref": "YjJjX2luc3RhbmNlOnd4eXpfcHJk",
          "id": "wxyz_prd",
          "type": "b2c_instance"
        }
      ]
    }
    ```
    
    _Example: UnconstrainedPermissionGrantResponse_ Successful unconstrained direct permission grant
    
    Example response body returned after a permission with no `allowedResourceTypes` has been directly granted. The `resources` field is omitted.
    
    ```
    {
      "key": "cc_admin",
      "name": "Control Center Administrator",
      "service": "cc",
      "allowedResourceTypes": [],
      "grantState": "granted"
    }
    ```
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **403** The caller is authenticated but not authorized — the caller's role assignment does not include the permission required for this operation. Authorization is role-based; see the security scheme description for details.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Forbidden_ Permission denied
    
    Example error returned when the caller is authenticated but not authorized to perform the requested operation. Authorization is role-based; ensure the caller (user or API client) has a role that grants access to this endpoint.
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access is denied"
    }
    ```
    
*   **404**
    
    The user or organization does not exist, or the caller lacks access to it. The two cases are deliberately indistinguishable to the caller (existence-hiding), and the response body type signals which path segment failed to resolve:
    
    *   `OrganizationNotFoundErrorResponse` — the specified Account Manager organization does not exist, or the caller lacks access to it.
    *   `UserNotFoundErrorResponse` — the organization is accessible, but the specified user does not exist within it, or is not visible to the caller (per-user visibility may vary with the caller's role).
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse | UserNotFoundErrorResponse`.
    
    One of: `OrganizationNotFoundErrorResponse`, `UserNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
    _Example UserNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/users/{userId} 404 response._
    
*   **409** The permission is already directly granted to this user.
    
    Media type: `application/problem+json`. Schema: `PermissionAlreadyGrantedErrorResponse`.
    
    _Example: PermissionAlreadyGrantedErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/permission-already-granted",
      "detail": "Permission with key 'ecom_user' is already directly granted to user 'a7f3e2c1-4b5a-4789-8123-456789abcdef'.",
      "title": "Permission Already Granted"
    }
    ```
    
*   **422**
    
    The permission grant request is well-formed but fails server-side validation. The `type` field of the response identifies the specific failure:
    
    *   `permission-not-found` — the specified permission does not exist
    *   `resources-not-allowed-for-permission` — resources were provided for a permission that does not support resource constraints
    *   `invalid-resource-type-for-permission` — a provided resource's type is not in the permission's `allowedResourceTypes`
    *   `invalid-resource-reference` — a provided resource reference does not address a known resource
    *   `invalid-permission-grant` — one or more fields of the permission grant request failed server-side semantic validation
    
    Media type: `application/problem+json`. Schema: `PermissionNotFoundForGrantErrorResponse | ResourcesNotAllowedForPermissionErrorResponse | InvalidResourceTypeForPermissionErrorResponse | InvalidResourceReferenceErrorResponse | InvalidPermissionGrantErrorResponse`.
    
    One of: `PermissionNotFoundForGrantErrorResponse`, `ResourcesNotAllowedForPermissionErrorResponse`, `InvalidResourceTypeForPermissionErrorResponse`, `InvalidResourceReferenceErrorResponse`, `InvalidPermissionGrantErrorResponse`.
    
    _Example: PermissionNotFoundForGrantErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/permission-not-found-for-grant",
      "detail": "Permission with key 'ecom_user' does not exist.",
      "title": "Permission Not Found For Grant"
    }
    ```
    
    _Example: ResourcesNotAllowedForPermissionErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/resources-not-allowed-for-permission",
      "detail": "Permission 'ecom_user' does not support resource constraints.",
      "title": "Resources Not Allowed For Permission"
    }
    ```
    
    _Example: InvalidResourceTypeForPermissionErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-resource-type-for-permission",
      "detail": "Resource type 'b2c_instance' is not allowed for permission 'ecom_user'.",
      "title": "Invalid Resource Type For Permission"
    }
    ```
    
    _Example: InvalidResourceReferenceErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-resource-reference",
      "detail": "Resource reference 'YjJjX2luc3RhbmNlOmFiY2RfZGV2' does not address a known resource.",
      "title": "Invalid Resource Reference"
    }
    ```
    
    _Example: InvalidPermissionGrantErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-permission-grant",
      "detail": "One or more fields in the permission grant request failed semantic validation.",
      "title": "Invalid Permission Grant"
    }
    ```
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
*   **503** Account Manager is running in Maintenance Mode. In this mode the system is read-only; write operations are rejected until maintenance is complete. Retry after a brief delay or inspect platform status for the expected maintenance window duration.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example MaintenanceMode: same as POST /organizations/{organizationId}/users 503 response._ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    
    _Example: MaintenanceMode_ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    

### GET Get a single directly granted permission for an Account Manager user

`GET /organizations/{organizationId}/users/{userId}/permissions/{permissionKey}`

Operation ID: `getPermissionForUser`. Security: AmOAuth2.

Returns a single directly granted permission for the specified user, including the resources granted for that grant.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    
*   `userId` (path, string (uuid), required) The unique identifier of the Account Manager user in UUID format.  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
    
    _Example_
    
    ```
    a7f3e2c1-4b5a-4789-8123-456789abcdef
    ```
    
*   `permissionKey` (path, PermissionKey, required) The stable, unique identifier (`key`) of an Account Manager permission, normalized to lowercase snake\_case.
    
    _Example_
    
    ```
    ecom_user
    ```
    

#### Responses

*   **200** Successfully retrieved the directly granted permission.
    
    Media type: `application/json`. Schema: `UserPermission`.
    
    _Example PermissionGrantGetResponse: same as POST /organizations/{organizationId}/users/{userId}/permissions 201 response._ Single directly granted permission
    
    Example response showing a single directly granted permission for a user.
    
    _Example: PermissionGrantGetResponse_ Single directly granted permission
    
    Example response showing a single directly granted permission for a user.
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **403** The caller is authenticated but not authorized — the caller's role assignment does not include the permission required for this operation. Authorization is role-based; see the security scheme description for details.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Forbidden_ Permission denied
    
    Example error returned when the caller is authenticated but not authorized to perform the requested operation. Authorization is role-based; ensure the caller (user or API client) has a role that grants access to this endpoint.
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access is denied"
    }
    ```
    
*   **404**
    
    The directly granted permission does not exist, or one of the addressed resources (organization, user, or grant) is not accessible to the caller. The cases are deliberately indistinguishable to the caller (existence-hiding), and the response body type signals which path segment failed to resolve:
    
    *   `OrganizationNotFoundErrorResponse` — the organization does not exist, or the caller lacks access to it.
    *   `UserNotFoundErrorResponse` — the user does not exist within the organization, or is not visible to the caller.
    *   `PermissionGrantNotFoundErrorResponse` — the permission is not currently directly granted to the user (this also covers the case where the permission does not exist at all).
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse | UserNotFoundErrorResponse | PermissionGrantNotFoundErrorResponse`.
    
    One of: `OrganizationNotFoundErrorResponse`, `UserNotFoundErrorResponse`, `PermissionGrantNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
    _Example UserNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/users/{userId} 404 response._
    
    _Example: PermissionGrantNotFoundErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/permission-grant-not-found",
      "detail": "Permission with key 'ecom_user' is not directly granted to user 'a7f3e2c1-4b5a-4789-8123-456789abcdef'.",
      "title": "Permission Grant Not Found"
    }
    ```
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    

### DELETE Remove a directly granted permission from an Account Manager user

`DELETE /organizations/{organizationId}/users/{userId}/permissions/{permissionKey}`

Operation ID: `removePermissionFromUser`. Security: AmOAuth2.

Removes the specified directly granted permission from the user. All resources previously associated with this permission grant are also removed. Permissions the user holds via role assignments are not affected.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    
*   `userId` (path, string (uuid), required) The unique identifier of the Account Manager user in UUID format.  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
    
    _Example_
    
    ```
    a7f3e2c1-4b5a-4789-8123-456789abcdef
    ```
    
*   `permissionKey` (path, PermissionKey, required) The stable, unique identifier (`key`) of an Account Manager permission, normalized to lowercase snake\_case.
    
    _Example_
    
    ```
    ecom_user
    ```
    

#### Responses

*   **200** Permission grant successfully removed.
    
    Media type: `application/json`. Schema: `PermissionGrantRemovalResult`.
    
    _Example: PermissionGrantRemovedResponse_ Removed direct permission grant
    
    Example confirmation payload returned after a directly granted permission has been removed. All resources previously associated with this grant are also removed.
    
    ```
    {
      "deletedAt": "2026-04-23T11:30:00.000Z"
    }
    ```
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **403** The caller is authenticated but not authorized — the caller's role assignment does not include the permission required for this operation. Authorization is role-based; see the security scheme description for details.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Forbidden_ Permission denied
    
    Example error returned when the caller is authenticated but not authorized to perform the requested operation. Authorization is role-based; ensure the caller (user or API client) has a role that grants access to this endpoint.
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access is denied"
    }
    ```
    
*   **404**
    
    The directly granted permission does not exist, or one of the addressed resources (organization, user, or grant) is not accessible to the caller. The cases are deliberately indistinguishable to the caller (existence-hiding), and the response body type signals which path segment failed to resolve:
    
    *   `OrganizationNotFoundErrorResponse` — the organization does not exist, or the caller lacks access to it.
    *   `UserNotFoundErrorResponse` — the user does not exist within the organization, or is not visible to the caller.
    *   `PermissionGrantNotFoundErrorResponse` — the permission is not currently directly granted to the user (this also covers the case where the permission does not exist at all).
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse | UserNotFoundErrorResponse | PermissionGrantNotFoundErrorResponse`.
    
    One of: `OrganizationNotFoundErrorResponse`, `UserNotFoundErrorResponse`, `PermissionGrantNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
    _Example UserNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/users/{userId} 404 response._
    
    _Example PermissionGrantNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/users/{userId}/permissions/{permissionKey} 404 response._
    
*   **422**
    
    The permission removal is well-formed but the resulting user fails server-side validation. The `type` field of the response identifies the specific failure:
    
    *   `invalid-permission-removal` — one or more fields of the resulting user failed server-side semantic validation
    
    Media type: `application/problem+json`. Schema: `InvalidPermissionRemovalErrorResponse`.
    
    _Example: InvalidPermissionRemovalErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-permission-removal",
      "detail": "One or more fields of the resulting user failed semantic validation after the permission was removed.",
      "title": "Invalid Permission Removal"
    }
    ```
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
*   **503** Account Manager is running in Maintenance Mode. In this mode the system is read-only; write operations are rejected until maintenance is complete. Retry after a brief delay or inspect platform status for the expected maintenance window duration.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example MaintenanceMode: same as POST /organizations/{organizationId}/users 503 response._ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    
    _Example: MaintenanceMode_ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    

### GET Get resources for an Account Manager user

`GET /organizations/{organizationId}/users/{userId}/resources`

Operation ID: `getResourcesForUser`. Security: AmOAuth2.

Returns a resource-centric, read-only view of the user's resources, aggregated across the directly granted permissions that confer them. Each entry appears once per resource and lists the `permissionKeys` of the permissions through which the resource is granted (or grantable) to the user, together with the resource's stable `ref`. Only resources conferred through directly granted permissions are returned.

By default (`grantState` omitted) the response contains the resources currently granted to the user across all of their directly granted permissions. Set `grantState=grantable` to instead return the server-computed set of resources the calling administrator could grant, aggregated across every permission that is currently granted, or directly grantable, to the user (bounded by the caller's grant authority and each permission's `allowedResourceTypes`). Exclusion of already granted resources is applied per resource and permission pair: a resource already granted through one permission still appears as `grantable` for any other permission that could additionally confer it.

Narrow the view to a single permission with the `permissionKey` query parameter. A `permissionKey` that the user neither holds nor could be granted (in `grantable` mode) yields an empty collection rather than a 404.

This endpoint is read-only. To attach a resource, choose the write path by whether the conferring permission is already directly granted: for a permission the user already holds, `POST /organizations/{organizationId}/users/{userId}/permissions/{permissionKey}/resources`; for a permission the user does not yet hold (surfaced only in `grantState=grantable` mode), grant the permission and the resource together via `POST /organizations/{organizationId}/users/{userId}/permissions` with an initial `resources[]` body. To detach a resource, `DELETE` it under each conferring permission individually. A resource listing multiple `permissionKeys` remains accessible through the others until removed from each.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    
*   `userId` (path, string (uuid), required) The unique identifier of the Account Manager user in UUID format.  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
    
    _Example_
    
    ```
    a7f3e2c1-4b5a-4789-8123-456789abcdef
    ```
    
*   `permissionKey` (query, PermissionKey) Narrows the user's resources to a single directly granted permission, identified by its `key`. When omitted, resources are aggregated across all of the user's applicable permissions. A `permissionKey` the user neither holds (in `granted` mode) nor could be granted (in `grantable` mode) yields `200 OK` with an empty `data[]` rather than a 404. Repeating this query parameter (`?permissionKey=a&permissionKey=b`) is rejected with `400 Bad Request`.
*   `grantState` (query, object) Selects which set of the user's resources to return. When omitted, the endpoint returns the resources currently `granted` to the user, aggregated across their directly granted permissions. Set to `grantable` to instead return the server-computed set of resources the calling administrator could grant, aggregated across every permission that is currently granted to, or directly grantable to, the user (bounded by the caller's grant authority and each permission's `allowedResourceTypes`, and excluding, per resource and permission pair, resources already granted through that same permission). A resource already granted through one permission still appears as `grantable` for any other permission that could additionally confer it. Combine with the `permissionKey` query parameter to restrict either set to a single permission. Repeating this query parameter (`?grantState=granted&grantState=grantable`) is rejected with `400 Bad Request`.  
    Default: `granted`.

#### Responses

*   **200** Successfully retrieved the user's resources.
    
    Media type: `application/json`. Schema: `UserResources`.
    
    _Example: GrantedResourcesResponse_ Granted resources for a user
    
    Example response showing the resources currently granted to the user, aggregated across their directly granted permissions. Each resource lists the `permissionKeys` of the permissions through which it is granted; resources of different types may be mixed in the same list.
    
    ```
    {
      "limit": 3,
      "total": 3,
      "data": [
        {
          "ref": "YjJjX2luc3RhbmNlOnd4eXpfcHJk",
          "id": "wxyz_prd",
          "type": "b2c_instance",
          "grantState": "granted",
          "permissionKeys": [
            "ecom_user",
            "logcenter_user"
          ]
        },
        {
          "ref": "YjJjX2luc3RhbmNlOnd4eXpfZGV2",
          "id": "wxyz_dev",
          "type": "b2c_instance",
          "grantState": "granted",
          "permissionKeys": [
            "ecom_user"
          ]
        },
        {
          "ref": "YjJjX3JlYWxtX3NhbmRib3hlczp3eHl6",
          "id": "wxyz",
          "type": "b2c_realm_sandboxes",
          "grantState": "granted",
          "permissionKeys": [
            "logcenter_user"
          ]
        }
      ]
    }
    ```
    
    _Example: GrantableResourcesResponse_ Grantable resources for a user
    
    Example response body showing the resources the calling administrator could grant to the user (requested via `grantState=grantable`), aggregated across the permissions that could confer them. Each resource lists the `permissionKeys` of the permissions through which it could be granted.
    
    ```
    {
      "limit": 4,
      "total": 4,
      "data": [
        {
          "ref": "YjJjX2luc3RhbmNlOmFiY2RfcHJk",
          "id": "abcd_prd",
          "type": "b2c_instance",
          "grantState": "grantable",
          "permissionKeys": [
            "ecom_user"
          ]
        },
        {
          "ref": "YjJjX2luc3RhbmNlOmFiY2RfZGV2",
          "id": "abcd_dev",
          "type": "b2c_instance",
          "grantState": "grantable",
          "permissionKeys": [
            "ecom_user",
            "logcenter_user"
          ]
        },
        {
          "ref": "YjJjX3JlYWxtX3NhbmRib3hlczphYmNk",
          "id": "abcd",
          "type": "b2c_realm_sandboxes",
          "grantState": "grantable",
          "permissionKeys": [
            "logcenter_user"
          ]
        },
        {
          "ref": "YjJjX3JlYWxtX3NhbmRib3hlczplZmdo",
          "id": "efgh",
          "type": "b2c_realm_sandboxes",
          "grantState": "grantable",
          "permissionKeys": [
            "logcenter_user"
          ]
        }
      ]
    }
    ```
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **403** The caller is authenticated but not authorized — the caller's role assignment does not include the permission required for this operation. Authorization is role-based; see the security scheme description for details.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Forbidden_ Permission denied
    
    Example error returned when the caller is authenticated but not authorized to perform the requested operation. Authorization is role-based; ensure the caller (user or API client) has a role that grants access to this endpoint.
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access is denied"
    }
    ```
    
*   **404**
    
    The user or organization does not exist, or the caller lacks access to it. The two cases are deliberately indistinguishable to the caller (existence-hiding), and the response body type signals which path segment failed to resolve:
    
    *   `OrganizationNotFoundErrorResponse` — the specified Account Manager organization does not exist, or the caller lacks access to it.
    *   `UserNotFoundErrorResponse` — the organization is accessible, but the specified user does not exist within it, or is not visible to the caller (per-user visibility may vary with the caller's role).
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse | UserNotFoundErrorResponse`.
    
    One of: `OrganizationNotFoundErrorResponse`, `UserNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
    _Example UserNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/users/{userId} 404 response._
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    

### POST Grant a resource to a directly granted permission

`POST /organizations/{organizationId}/users/{userId}/permissions/{permissionKey}/resources`

Operation ID: `grantResourceToPermissionForUser`. Security: AmOAuth2.

Adds a resource to a directly granted permission.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    
*   `userId` (path, string (uuid), required) The unique identifier of the Account Manager user in UUID format.  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
    
    _Example_
    
    ```
    a7f3e2c1-4b5a-4789-8123-456789abcdef
    ```
    
*   `permissionKey` (path, PermissionKey, required) The stable, unique identifier (`key`) of an Account Manager permission, normalized to lowercase snake\_case.
    
    _Example_
    
    ```
    ecom_user
    ```
    

#### Request body (required)

The resource to add to the existing permission grant, identified by its `ref` as returned by `GET /organizations/{organizationId}/users/{userId}/resources` with `grantState=grantable`.

Media type: `application/json`. Schema: `ResourceGrantRequest`.

_Example: ResourceGrant_ Grant a resource by its reference

Adds a resource to an existing directly granted permission. The `ref` is an opaque resource reference as returned by `GET /organizations/{organizationId}/users/{userId}/resources` with `grantState=grantable`.

```
{
  "ref": "YjJjX2luc3RhbmNlOmFiY2RfZGV2"
}
```

#### Responses

*   **201** Resource successfully granted; the response body contains the granted resource, including its `ref`.
    
    Headers:
    
    *   `Location` (string) The URI of the resource that was granted, addressing the grant by its `ref`.  
        Maximum length: 2048. Example: `/merchant/am-admin/v1/organizations/5ed0988a-30e5-4d1d-92f5-0ae1f38762ae/users/a7f3e2c1-4b5a-4789-8123-456789abcdef/permissions/ecom_user/resources/YjJjX2luc3RhbmNlOmFiY2RfZGV2`.
    
    Media type: `application/json`. Schema: `Resource`.
    
    _Example: ResourceGrantedResponse_ Granted resource
    
    Example of the resource that was granted to a directly granted permission, including the `ref` used to address the resource in subsequent calls.
    
    ```
    {
      "ref": "YjJjX2luc3RhbmNlOnd4eXpfcHJk",
      "id": "wxyz_prd",
      "type": "b2c_instance"
    }
    ```
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **403** The caller is authenticated but not authorized — the caller's role assignment does not include the permission required for this operation. Authorization is role-based; see the security scheme description for details.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Forbidden_ Permission denied
    
    Example error returned when the caller is authenticated but not authorized to perform the requested operation. Authorization is role-based; ensure the caller (user or API client) has a role that grants access to this endpoint.
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access is denied"
    }
    ```
    
*   **404**
    
    The directly granted permission does not exist, or one of the addressed resources (organization, user, or grant) is not accessible to the caller. The cases are deliberately indistinguishable to the caller (existence-hiding), and the response body type signals which path segment failed to resolve:
    
    *   `OrganizationNotFoundErrorResponse` — the organization does not exist, or the caller lacks access to it.
    *   `UserNotFoundErrorResponse` — the user does not exist within the organization, or is not visible to the caller.
    *   `PermissionGrantNotFoundErrorResponse` — the permission is not currently directly granted to the user (this also covers the case where the permission does not exist at all).
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse | UserNotFoundErrorResponse | PermissionGrantNotFoundErrorResponse`.
    
    One of: `OrganizationNotFoundErrorResponse`, `UserNotFoundErrorResponse`, `PermissionGrantNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
    _Example UserNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/users/{userId} 404 response._
    
    _Example PermissionGrantNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/users/{userId}/permissions/{permissionKey} 404 response._
    
*   **409** The specified resource is already granted to this permission for the user.
    
    Media type: `application/problem+json`. Schema: `ResourceAlreadyGrantedErrorResponse`.
    
    _Example: ResourceAlreadyGrantedErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/resource-already-granted",
      "detail": "Resource with reference 'YjJjX2luc3RhbmNlOmFiY2RfZGV2' is already granted to permission 'ecom_user' for user 'a7f3e2c1-4b5a-4789-8123-456789abcdef'.",
      "title": "Resource Already Granted"
    }
    ```
    
*   **422**
    
    The resource grant request is well-formed but fails server-side validation. The `type` field of the response identifies the specific failure:
    
    *   `resources-not-allowed-for-permission` — the permission does not support resource constraints
    *   `invalid-resource-type-for-permission` — the resource's type is not in the permission's `allowedResourceTypes`
    *   `invalid-resource-reference` — the resource reference does not address a known resource
    *   `invalid-resource-grant` — the resource grant is well-formed but the resulting user failed semantic validation on persist
    
    Media type: `application/problem+json`. Schema: `ResourcesNotAllowedForPermissionErrorResponse | InvalidResourceTypeForPermissionErrorResponse | InvalidResourceReferenceErrorResponse | InvalidResourceGrantErrorResponse`.
    
    One of: `ResourcesNotAllowedForPermissionErrorResponse`, `InvalidResourceTypeForPermissionErrorResponse`, `InvalidResourceReferenceErrorResponse`, `InvalidResourceGrantErrorResponse`.
    
    _Example ResourcesNotAllowedForPermissionErrorResponseExample: same as POST /organizations/{organizationId}/users/{userId}/permissions 422 response._
    
    _Example InvalidResourceTypeForPermissionErrorResponseExample: same as POST /organizations/{organizationId}/users/{userId}/permissions 422 response._
    
    _Example InvalidResourceReferenceErrorResponseExample: same as POST /organizations/{organizationId}/users/{userId}/permissions 422 response._
    
    _Example: InvalidResourceGrantErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-resource-grant",
      "detail": "One or more fields in the resource grant request failed semantic validation.",
      "title": "Invalid Resource Grant"
    }
    ```
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
*   **503** Account Manager is running in Maintenance Mode. In this mode the system is read-only; write operations are rejected until maintenance is complete. Retry after a brief delay or inspect platform status for the expected maintenance window duration.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example MaintenanceMode: same as POST /organizations/{organizationId}/users 503 response._ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    
    _Example: MaintenanceMode_ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    

### DELETE Remove a resource from a directly granted permission

`DELETE /organizations/{organizationId}/users/{userId}/permissions/{permissionKey}/resources/{resourceRef}`

Operation ID: `removeResourceFromPermissionForUser`. Security: AmOAuth2.

Removes a resource from a directly granted permission, addressed by its `ref` (supplied as the `{resourceRef}` path parameter). The `ref` is returned on each resource by `GET /organizations/{organizationId}/users/{userId}/resources` and on grant responses. This detaches the resource from this permission only; if the aggregated resource view lists the resource under more than one permission (`permissionKeys`), it remains accessible through the others until removed from each.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    
*   `userId` (path, string (uuid), required) The unique identifier of the Account Manager user in UUID format.  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
    
    _Example_
    
    ```
    a7f3e2c1-4b5a-4789-8123-456789abcdef
    ```
    
*   `permissionKey` (path, PermissionKey, required) The stable, unique identifier (`key`) of an Account Manager permission, normalized to lowercase snake\_case.
    
    _Example_
    
    ```
    ecom_user
    ```
    
*   `resourceRef` (path, ResourceRef, required) Opaque reference to a resource on a directly granted permission, as returned by `GET /organizations/{organizationId}/users/{userId}/resources`. Use these values as-is. The format may change without notice, within the documented maximum length, so don't construct or parse them.
    
    _Example_
    
    ```
    YjJjX2luc3RhbmNlOmFiY2RfZGV2
    ```
    

#### Responses

*   **200** Resource successfully removed.
    
    Media type: `application/json`. Schema: `PermissionResourceGrantRemovalResult`.
    
    _Example: PermissionResourceGrantRemovedResponse_ Removed resource grant
    
    Example confirmation payload returned after a resource grant has been removed from a directly granted permission.
    
    ```
    {
      "deletedAt": "2026-04-23T11:30:00.000Z"
    }
    ```
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **403** The caller is authenticated but not authorized — the caller's role assignment does not include the permission required for this operation. Authorization is role-based; see the security scheme description for details.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Forbidden_ Permission denied
    
    Example error returned when the caller is authenticated but not authorized to perform the requested operation. Authorization is role-based; ensure the caller (user or API client) has a role that grants access to this endpoint.
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access is denied"
    }
    ```
    
*   **404**
    
    The resource grant does not exist, or one of the addressed resources (organization, user, permission grant, or resource grant) is not accessible to the caller. The cases are deliberately indistinguishable to the caller (existence-hiding), and the response body type signals which path segment failed to resolve:
    
    *   `OrganizationNotFoundErrorResponse` — the organization does not exist, or the caller lacks access to it.
    *   `UserNotFoundErrorResponse` — the user does not exist within the organization, or is not visible to the caller.
    *   `PermissionGrantNotFoundErrorResponse` — the permission is not currently directly granted to the user (also covers the case where the permission does not exist at all).
    *   `ResourceGrantNotFoundErrorResponse` — the resource is not currently granted to the permission for this user.
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse | UserNotFoundErrorResponse | PermissionGrantNotFoundErrorResponse | ResourceGrantNotFoundErrorResponse`.
    
    One of: `OrganizationNotFoundErrorResponse`, `UserNotFoundErrorResponse`, `PermissionGrantNotFoundErrorResponse`, `ResourceGrantNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
    _Example UserNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/users/{userId} 404 response._
    
    _Example PermissionGrantNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/users/{userId}/permissions/{permissionKey} 404 response._
    
    _Example: ResourceGrantNotFoundErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/resource-grant-not-found",
      "detail": "Resource with reference 'YjJjX2luc3RhbmNlOmFiY2RfZGV2' is not granted to permission 'ecom_user' for user 'a7f3e2c1-4b5a-4789-8123-456789abcdef'.",
      "title": "Resource Grant Not Found"
    }
    ```
    
*   **422**
    
    The resource removal is well-formed but the resulting user fails server-side validation. The `type` field of the response identifies the specific failure:
    
    *   `invalid-resource-removal` — one or more fields of the resulting user failed server-side semantic validation
    
    Media type: `application/problem+json`. Schema: `InvalidResourceRemovalErrorResponse`.
    
    _Example: InvalidResourceRemovalErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-resource-removal",
      "detail": "One or more fields of the resulting user failed semantic validation after the resource was removed.",
      "title": "Invalid Resource Removal"
    }
    ```
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
*   **503** Account Manager is running in Maintenance Mode. In this mode the system is read-only; write operations are rejected until maintenance is complete. Retry after a brief delay or inspect platform status for the expected maintenance window duration.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example MaintenanceMode: same as POST /organizations/{organizationId}/users 503 response._ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    
    _Example: MaintenanceMode_ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    

### POST Reset an Account Manager user

`POST /organizations/{organizationId}/users/{userId}/actions/reset`

Operation ID: `resetUser`. Security: AmOAuth2.

Resets the specified user, returning the user to the `pending` state, clearing their credentials, and re-triggering the invitation flow. Can be invoked from any state.

**Effects**

*   The user's state is set to `pending`.
*   The user's password is cleared — the user must set a new password via the invitation flow before they can log in again.
*   A new activation link is sent to the user. Any previously issued activation codes are invalidated; only the link from the most recent reset email will work.
*   If the user was linked to an identity provider, that link is reset.
*   The user's assigned roles and directly granted permissions are preserved.

**Cooldown** Resets for the same user have a cooldown of 3 minutes. A reset attempted within the cooldown window is rejected with 422 Unprocessable Entity (`user-action-not-allowed`). This business-rule cooldown is separate from the general rate limit (429) that applies to all API calls.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    
*   `userId` (path, string (uuid), required) The unique identifier of the Account Manager user in UUID format.  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
    
    _Example_
    
    ```
    a7f3e2c1-4b5a-4789-8123-456789abcdef
    ```
    

#### Responses

*   **200** User successfully reset; the response body contains the updated user.
    
    Media type: `application/json`. Schema: `User`.
    
    _Example: UserResetResponse_ User after reset
    
    Example of a user after being reset. The user state is `pending`, password-related timestamps are cleared, and the invitation flow has been re-triggered. Assigned roles are preserved.
    
    ```
    {
      "id": "a7f3e2c1-4b5a-4789-8123-456789abcdef",
      "email": "john.doe@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "displayName": "John Doe",
      "activationState": "pending",
      "locked": false,
      "lastLoggedInAt": "2026-04-15",
      "passwordExpiresAt": null,
      "passwordModifiedAt": null,
      "deactivatedAt": null,
      "createdAt": "2025-12-01T09:00:00.000Z",
      "lastModifiedAt": "2026-04-20T12:00:00.000Z"
    }
    ```
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **403** The caller is authenticated but not authorized — the caller's role assignment does not include the permission required for this operation. Authorization is role-based; see the security scheme description for details.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Forbidden_ Permission denied
    
    Example error returned when the caller is authenticated but not authorized to perform the requested operation. Authorization is role-based; ensure the caller (user or API client) has a role that grants access to this endpoint.
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access is denied"
    }
    ```
    
*   **404**
    
    The user or organization does not exist, or the caller lacks access to it. The two cases are deliberately indistinguishable to the caller (existence-hiding), and the response body type signals which path segment failed to resolve:
    
    *   `OrganizationNotFoundErrorResponse` — the specified Account Manager organization does not exist, or the caller lacks access to it.
    *   `UserNotFoundErrorResponse` — the organization is accessible, but the specified user does not exist within it, or is not visible to the caller (per-user visibility may vary with the caller's role).
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse | UserNotFoundErrorResponse`.
    
    One of: `OrganizationNotFoundErrorResponse`, `UserNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
    _Example UserNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/users/{userId} 404 response._
    
*   **422** The action is well-formed and the user is accessible, but the reset is blocked by a business rule. This includes the 3-minute reset cooldown: a reset attempted within the cooldown window for the same user is rejected here.
    
    Media type: `application/problem+json`. Schema: `UserActionNotAllowedErrorResponse`.
    
    _Example: UserResetCooldown_ User reset blocked by cooldown
    
    Example error returned when a user reset is rejected because the user was already reset within the cooldown period (3 minutes). The business-rule cooldown maps to 422; this is separate from the general rate limit (429).
    
    ```
    {
      "title": "User Action Not Allowed",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/user-action-not-allowed",
      "detail": "The action is not allowed due to a business rule or policy constraint.",
      "violations": [
        {
          "parameter": "userId",
          "reason": "User was already reset within the last three minutes"
        }
      ]
    }
    ```
    
    _Example: UserActionNotAllowedErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/user-action-not-allowed",
      "detail": "The action is not allowed due to a business rule or policy constraint.",
      "title": "User Action Not Allowed"
    }
    ```
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
*   **503** Account Manager is running in Maintenance Mode. In this mode the system is read-only; write operations are rejected until maintenance is complete. Retry after a brief delay or inspect platform status for the expected maintenance window duration.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example MaintenanceMode: same as POST /organizations/{organizationId}/users 503 response._ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    
    _Example: MaintenanceMode_ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    

### POST Deactivate an Account Manager user

`POST /organizations/{organizationId}/users/{userId}/actions/deactivate`

Operation ID: `deactivateUser`. Security: AmOAuth2.

Deactivates the specified user, moving them to the `deactivated` state. The operation is reversible via the `reset` action, which returns the user to the `pending` state and re-triggers the invitation flow. For a permanent, irreversible deletion, use the delete endpoint after deactivation. If the user is already in the `deactivated` state, the request is rejected with 409 Conflict.

**Effects**

*   The user's activationState is set to `deactivated`.
*   Any in-flight invitation (activation code) is invalidated.
*   The user's password is preserved.
*   The user's assigned roles and directly granted permissions are preserved.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    
*   `userId` (path, string (uuid), required) The unique identifier of the Account Manager user in UUID format.  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
    
    _Example_
    
    ```
    a7f3e2c1-4b5a-4789-8123-456789abcdef
    ```
    

#### Responses

*   **200** User successfully deactivated; the response body contains the updated user.
    
    Media type: `application/json`. Schema: `User`.
    
    _Example: UserDeactivatedResponse_ User after deactivation
    
    Example of a user after being deactivated. The user activationState is `deactivated`; password and role assignments are preserved; any in-flight invitation has been invalidated.
    
    ```
    {
      "id": "a7f3e2c1-4b5a-4789-8123-456789abcdef",
      "email": "john.doe@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "displayName": "John Doe",
      "activationState": "deactivated",
      "locked": false,
      "lastLoggedInAt": "2026-04-15",
      "passwordExpiresAt": "2026-07-15T00:00:00.000Z",
      "passwordModifiedAt": "2026-01-15T14:20:00.000Z",
      "deactivatedAt": "2026-04-20T12:30:00.000Z",
      "createdAt": "2025-12-01T09:00:00.000Z",
      "lastModifiedAt": "2026-04-20T12:30:00.000Z"
    }
    ```
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **403** The caller is authenticated but not authorized — the caller's role assignment does not include the permission required for this operation. Authorization is role-based; see the security scheme description for details.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Forbidden_ Permission denied
    
    Example error returned when the caller is authenticated but not authorized to perform the requested operation. Authorization is role-based; ensure the caller (user or API client) has a role that grants access to this endpoint.
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access is denied"
    }
    ```
    
*   **404**
    
    The user or organization does not exist, or the caller lacks access to it. The two cases are deliberately indistinguishable to the caller (existence-hiding), and the response body type signals which path segment failed to resolve:
    
    *   `OrganizationNotFoundErrorResponse` — the specified Account Manager organization does not exist, or the caller lacks access to it.
    *   `UserNotFoundErrorResponse` — the organization is accessible, but the specified user does not exist within it, or is not visible to the caller (per-user visibility may vary with the caller's role).
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse | UserNotFoundErrorResponse`.
    
    One of: `OrganizationNotFoundErrorResponse`, `UserNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
    _Example UserNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/users/{userId} 404 response._
    
*   **409** The user is already in the `deactivated` state.
    
    Media type: `application/problem+json`. Schema: `UserAlreadyDeactivatedErrorResponse`.
    
    _Example: UserAlreadyDeactivatedErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/user-already-deactivated",
      "detail": "User with ID 'a7f3e2c1-4b5a-4789-8123-456789abcdef' is already in the 'deactivated' state.",
      "title": "User Already Deactivated"
    }
    ```
    
*   **422** The action is well-formed, the user is accessible to the caller, and the user is in a state that permits the action, but the operation is blocked by a business rule or policy constraint. The `violations` array identifies each blocked check.
    
    Media type: `application/problem+json`. Schema: `UserActionNotAllowedErrorResponse`.
    
    _Example UserActionNotAllowedErrorResponseExample: same as POST /organizations/{organizationId}/users/{userId}/actions/reset 422 response._
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
*   **503** Account Manager is running in Maintenance Mode. In this mode the system is read-only; write operations are rejected until maintenance is complete. Retry after a brief delay or inspect platform status for the expected maintenance window duration.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example MaintenanceMode: same as POST /organizations/{organizationId}/users 503 response._ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    
    _Example: MaintenanceMode_ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    

### POST Unlock an Account Manager user

`POST /organizations/{organizationId}/users/{userId}/actions/unlock`

Operation ID: `unlockUser`. Security: AmOAuth2.

Unlocks the specified user, clearing the lock that was set after too many failed login attempts. The user's `activationState` is not affected. If the user is not locked, the request is rejected with 409 Conflict.

**Effects**

*   The user's account lock is cleared and the user can log in again.

#### Parameters

*   `organizationId` (path, OrganizationUuid, required) An identifier for the Account Manager organization in UUID format.
    
    _Example_
    
    ```
    5ed0988a-30e5-4d1d-92f5-0ae1f38762ae
    ```
    
*   `userId` (path, string (uuid), required) The unique identifier of the Account Manager user in UUID format.  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
    
    _Example_
    
    ```
    a7f3e2c1-4b5a-4789-8123-456789abcdef
    ```
    

#### Responses

*   **200** User successfully unlocked; the response body contains the updated user.
    
    Media type: `application/json`. Schema: `User`.
    
    _Example: UserUnlockedResponse_ User after unlock
    
    Example of a user after being unlocked. The `locked` flag is `false`; all other fields are unchanged.
    
    ```
    {
      "id": "a7f3e2c1-4b5a-4789-8123-456789abcdef",
      "email": "john.doe@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "displayName": "John Doe",
      "activationState": "active",
      "locked": false,
      "lastLoggedInAt": "2026-04-15",
      "passwordExpiresAt": "2026-07-15T00:00:00.000Z",
      "passwordModifiedAt": "2026-01-15T14:20:00.000Z",
      "deactivatedAt": null,
      "createdAt": "2025-12-01T09:00:00.000Z",
      "lastModifiedAt": "2026-04-30T09:15:00.000Z"
    }
    ```
    
*   **400**
    
    The request is invalid. The `type` field in the response body indicates the specific validation failure:
    
    *   `bad-request` — generic bad request not covered by a more specific type
    *   `invalid-json` — body is not valid JSON
    *   `missing-parameter` — a required parameter is absent
    *   `undefined-parameter` — a parameter is not defined in the API specification
    *   `undefined-query-parameter` — a query parameter is not defined for the operation
    *   `invalid-parameter-type` — a parameter has the wrong data type
    *   `invalid-parameter-constraints` — one or more parameter values violate a constraint (range, pattern, format)
    
    Media type: `application/problem+json`. Schema: `BadRequestErrorResponse | InvalidJsonErrorResponse | MissingParameterErrorResponse | UndefinedParameterErrorResponse | UndefinedQueryParameterErrorResponse | InvalidParameterTypeErrorResponse | InvalidParameterConstraintsErrorResponse`.
    
    One of: `BadRequestErrorResponse`, `InvalidJsonErrorResponse`, `MissingParameterErrorResponse`, `UndefinedParameterErrorResponse`, `UndefinedQueryParameterErrorResponse`, `InvalidParameterTypeErrorResponse`, `InvalidParameterConstraintsErrorResponse`.
    
    _Example BadRequestErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example UndefinedQueryParameterErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterTypeErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example InvalidParameterConstraintsErrorResponseExample: same as GET /organizations/{organizationId} 400 response._
    
    _Example: InvalidJsonErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-json",
      "detail": "The request body is not valid JSON.",
      "title": "Invalid Json"
    }
    ```
    
    _Example: MissingParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/missing-parameter",
      "detail": "Required parameter 'organizationId' is missing.",
      "title": "Missing Parameter"
    }
    ```
    
*   **401** Authentication failed — the request did not carry a valid bearer token (missing, malformed, expired, or otherwise invalid). Obtain a fresh token from Account Manager and retry.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Unauthorized_ Authentication required
    
    Example error returned when the request lacks a valid bearer token — for example, the `Authorization` header is missing, malformed, or carries an expired or otherwise invalid token.
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Access is denied"
    }
    ```
    
*   **403** The caller is authenticated but not authorized — the caller's role assignment does not include the permission required for this operation. Authorization is role-based; see the security scheme description for details.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: Forbidden_ Permission denied
    
    Example error returned when the caller is authenticated but not authorized to perform the requested operation. Authorization is role-based; ensure the caller (user or API client) has a role that grants access to this endpoint.
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access is denied"
    }
    ```
    
*   **404**
    
    The user or organization does not exist, or the caller lacks access to it. The two cases are deliberately indistinguishable to the caller (existence-hiding), and the response body type signals which path segment failed to resolve:
    
    *   `OrganizationNotFoundErrorResponse` — the specified Account Manager organization does not exist, or the caller lacks access to it.
    *   `UserNotFoundErrorResponse` — the organization is accessible, but the specified user does not exist within it, or is not visible to the caller (per-user visibility may vary with the caller's role).
    
    Media type: `application/problem+json`. Schema: `OrganizationNotFoundErrorResponse | UserNotFoundErrorResponse`.
    
    One of: `OrganizationNotFoundErrorResponse`, `UserNotFoundErrorResponse`.
    
    _Example OrganizationNotFoundErrorResponseExample: same as GET /organizations/{organizationId} 404 response._
    
    _Example UserNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/users/{userId} 404 response._
    
*   **409** The user is not locked.
    
    Media type: `application/problem+json`. Schema: `UserAlreadyUnlockedErrorResponse`.
    
    _Example: UserAlreadyUnlockedErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/user-already-unlocked",
      "detail": "User with ID 'a7f3e2c1-4b5a-4789-8123-456789abcdef' is not locked.",
      "title": "User Already Unlocked"
    }
    ```
    
*   **422** The action is well-formed, the user is accessible to the caller, and the user is in a state that permits the action, but the operation is blocked by a business rule or policy constraint. The `violations` array identifies each blocked check.
    
    Media type: `application/problem+json`. Schema: `UserActionNotAllowedErrorResponse`.
    
    _Example UserActionNotAllowedErrorResponseExample: same as POST /organizations/{organizationId}/users/{userId}/actions/reset 422 response._
    
*   **429** The caller has exceeded the allowed number of requests per minute. Inspect the rate-limit response headers and retry after the time indicated by `x-ratelimit-reset`.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example RateLimitExceeded: same as GET /organizations/{organizationId} 429 response._ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
    _Example: RateLimitExceeded_ Rate limit exceeded
    
    Example error returned when the caller has exceeded the allowed number of requests per minute. Inspect the `x-ratelimit-reset` response header for the number of seconds until the window resets.
    
*   **503** Account Manager is running in Maintenance Mode. In this mode the system is read-only; write operations are rejected until maintenance is complete. Retry after a brief delay or inspect platform status for the expected maintenance window duration.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example MaintenanceMode: same as POST /organizations/{organizationId}/users 503 response._ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    
    _Example: MaintenanceMode_ Account Manager is in Maintenance Mode
    
    Example error returned when Account Manager is running in Maintenance Mode. In this mode the system is read-only and all write operations are rejected until maintenance is complete.
    

## Schemas

### OrganizationUuid

An identifier for the Salesforce Commerce Cloud organization in uuid format the request is being made by.

Type: `string (uuid)`.

Example: `5ed0988a-30e5-4d1d-92f5-0ae1f38762ae`.

### Organization

Document representing an Account Manager organization with settings relevant for user management.

*   `id` (_string (uuid)_, required, read-only) The unique identifier of the Account Manager organization.  
    Example: `550e8400-e29b-41d4-a716-446655440000`.
*   `name` (_string_, required) The name of the Account Manager organization.  
    Minimum length: 1. Maximum length: 255. Example: `Acme Corporation`.
*   `passwordMinLength` (_integer_, required) Minimum password length required for user passwords.  
    Minimum: 12. Maximum: 100. Example: `12`.
*   `passwordHistorySize` (_integer_, required) Number of previous passwords that cannot be reused.  
    Minimum: 4. Maximum: 100. Example: `4`.
*   `passwordExpiration` (_string (duration)_, required) Duration after which user passwords expire, expressed as an ISO 8601 duration string in whole days (e.g. `P90D` for 90 days). Minimum: `P5D` (5 days); maximum: `P90D` (90 days).  
    Pattern: ^P(\[5-9\]|\[1-8\]\[0-9\]|90)D$. Example: `P90D`.
*   `inactiveUserAutoDeactivate` (_boolean_, required) Whether to automatically deactivate users after a period of inactivity.  
    Example: `false`.
*   `inactiveUserDuration` (_string (duration)_, required) Duration of inactivity after which a user is automatically deactivated, expressed as an ISO 8601 duration string in whole days (e.g. `P90D` for 90 days). Minimum: `P10D` (10 days); maximum: `P90D` (90 days).  
    Pattern: ^P(\[1-8\]\[0-9\]|90)D$. Example: `P90D`.
*   `createdAt` (_string (date-time)_, required, read-only) The date and time when the Account Manager organization was created.  
    Example: `2024-01-15T10:30:00.000Z`.
*   `lastModifiedAt` (_string (date-time)_, required, read-only, nullable) The date and time when the Account Manager organization was last modified. `null` for organizations that have not been modified since creation.  
    Example: `2024-10-14T14:20:00.000Z`.

### BadRequestErrorResponse

Returned when the request fails validation and no more specific error type applies.

Includes all fields of `ErrorResponse`.

*   `parameter` (_string_)  
    Example: `limit`.
*   `reason` (_string_)  
    Example: `Value must be a positive integer.`.

### InvalidJsonErrorResponse

Returned when the request body is not valid JSON.

Includes all fields of `ErrorResponse`.

### MissingParameterErrorResponse

Returned when a required parameter is absent from the request.

Includes all fields of `ErrorResponse`.

*   `parameter` (_string_)  
    Example: `organizationId`.

### UndefinedParameterErrorResponse

Returned when the request contains a parameter not defined in the API specification.

Includes all fields of `ErrorResponse`.

*   `parameter` (_string_)  
    Example: `unknownParam`.

### UndefinedQueryParameterErrorResponse

Returned when a query parameter is not defined for the operation.

Includes all fields of `ErrorResponse`.

*   `parameter` (_string_)  
    Minimum length: 1. Maximum length: 256. Example: `unknownParam`.

### InvalidParameterTypeErrorResponse

Returned when a parameter value has the wrong data type.

Includes all fields of `ErrorResponse`.

*   `parameter` (_string_)  
    Example: `limit`.
*   `expectedType` (_string_)  
    Example: `integer`.
*   `actualType` (_string_)  
    Example: `string`.

### InvalidParameterConstraintsErrorResponse

Returned when one or more parameter values violate a constraint such as min, max, pattern, or format. The `violations` array carries one entry per offending parameter. The array can be empty if the server doesn't disclose specific failures, for example, when the underlying validation surfaces sensitive details.

Includes all fields of `ErrorResponse`.

*   `violations` (_array of ViolationItem_, required) One entry per parameter that violated a constraint. May be empty if the server elects not to disclose specific failures.
    
    _Example_
    
    ```
    [
      {
        "parameter": "email",
        "reason": "Value does not match the required email format."
      },
      {
        "parameter": "limit",
        "reason": "Value must be a positive integer."
      }
    ]
    ```
    

### ErrorResponse

*   `title` (_string_, required) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization  
    Maximum length: 256. Example: `You do not have enough credit`.
*   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
    Maximum length: 2048. Example: `NotEnoughMoney`.
*   `detail` (_string_, required) A human-readable explanation specific to this occurrence of the problem.  
    Example: `Your current balance is 30, but that costs 50`.
*   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
    Maximum length: 2048. Example: `/account/12345/msgs/abc`.

### OrganizationNotFoundErrorResponse

Returned when the specified Account Manager organization does not exist, or when the caller lacks access to it. The two cases are deliberately indistinguishable to the caller (existence-hiding): an unauthorized caller must not be able to determine whether a given organization exists by probing this endpoint.

Includes all fields of `ErrorResponse`.

*   `organizationId` (_string (uuid)_)  
    Example: `5ed0988a-30e5-4d1d-92f5-0ae1f38762ae`.

### Roles

Paginated collection of Account Manager roles in the organization catalog. Each entry is catalog metadata only and does not include a user's assignment state. Results are returned in a stable server-defined order. Use `offset` and `limit` to page through the catalog.

Includes all fields of `PaginatedResultBase`.

*   `data` (_array of Role_, required) The page of roles from the organization catalog.

### Role

Catalog metadata for an Account Manager role. A role is a named bundle of permissions that can be assigned to users. Resources can't be pinned to a role's permissions. The `id` is the stable, unique identifier used to address a role.

*   `id` (_string (uuid)_, required) The unique identifier of the role in UUID format.  
    Example: `7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c`.
*   `name` (_string_, required) A short, human-readable name for the role.  
    Minimum length: 1. Maximum length: 255. Example: `User Administrator`.

### RoleNotFoundErrorResponse

Returned when the specified role does not exist in the organization.

Includes all fields of `ErrorResponse`.

*   `roleId` (_string (uuid)_)  
    Example: `7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c`.
*   `organizationId` (_string (uuid)_)  
    Example: `5ed0988a-30e5-4d1d-92f5-0ae1f38762ae`.

### Permissions

Paginated collection of Account Manager permissions in the organization catalog. Each entry is catalog metadata only and does not include `resources` granted to a user or a user's grant state. Results are returned in a stable server-defined order. Use `offset` and `limit` to page through the catalog.

Includes all fields of `PaginatedResultBase`.

*   `data` (_array of Permission_, required) The page of permissions from the organization catalog.

### PermissionKey

The stable, unique identifier of an Account Manager permission, normalized to lowercase snake\_case. This is the value used to address a permission in API paths, grant requests, and responses. Examples: `read_user`, `write_user`, `ecom_user`, `cc_admin`.

Type: `string`.

Minimum length: 1. Maximum length: 100. Pattern: ^\[a-z0-9\]+(\_\[a-z0-9\]+)\*$. Example: `ecom_user`.

### Permission

Catalog metadata for an Account Manager permission. A permission is the atomic unit of authorization. Each permission belongs to a service (for example, Account Manager, Business Manager, Commerce Cloud) and may optionally be constrained to one or more types of resource (such as a B2C Commerce instance or a B2C Commerce realm's sandboxes).

Permission keys and service identifiers are normalized to lowercase snake\_case on the wire, regardless of how the underlying service stores them. The `key` is the stable, unique identifier of a permission. Callers use the `key` to address a permission. The set of permissions is open-ended and grows over time; clients should not hard-code key or service values beyond the catalog they have observed.

*   `key` (_PermissionKey_, required)
*   `name` (_string_, required) A short, human-readable name for the permission.  
    Minimum length: 1. Maximum length: 255. Example: `Read User`.
*   `service` (_string_, required) The service the permission belongs to, normalized to lowercase snake\_case. Currently defined values include `am` (Account Manager), `bm` (Business Manager) and `cc` (Commerce Cloud). Additional values may be introduced over time; clients should treat unknown values as opaque rather than rejecting them.  
    Minimum length: 1. Maximum length: 100. Pattern: ^\[a-z0-9\]+(\_\[a-z0-9\]+)\*$. Example: `am`.
*   `allowedResourceTypes` (_array of ResourceType_, required)
    
    The set of resource types the permission may be constrained by when granted. An empty array indicates the permission is unconstrained — it cannot be associated with any resource. Examples:
    
    *   `read_user`: `[]` for now (resource types may be added later)
    *   `ecom_user`: `[b2c_instance, b2c_realm_sandboxes]`
    *   `cc_admin`: `[]`
    
    _Example_
    
    ```
    [
      "b2c_instance",
      "b2c_realm_sandboxes"
    ]
    ```
    

### PermissionNotFoundErrorResponse

Returned when the specified permission does not exist.

Includes all fields of `ErrorResponse`.

*   `key` (_PermissionKey_)

### UserActivationState

The activation state of a user account:

*   `pending`: user has been created but not yet activated
*   `active`: user account is active and functional
*   `deactivated`: user account has been deactivated (the user cannot log in; the record can be deleted or restored via the reset action)

Type: `string`.

Allowed values: `pending`, `active`, `deactivated`. Example: `active`.

### Users

Paginated collection of Account Manager users.

Includes all fields of `PaginatedResultBase`.

*   `data` (_array of User_, required) The collection of users matching the request.

### UserCreateRequest

Document representing a request to create a new Account Manager user in an Account Manager organization. The newly created user will be placed in the `pending` state and must complete the invitation flow to set their password before they can log in.

*   `email` (_string (email)_, required) The email address of the user (case-insensitive). Must be unique within the Account Manager organization. Also serves as the user's login identifier.  
    Minimum length: 5. Maximum length: 254. Example: `jane.doe@example.com`.
*   `firstName` (_string_, nullable) The first name of the user.  
    Minimum length: 1. Maximum length: 40. Example: `Jane`.
*   `lastName` (_string_, required) The last name (surname) of the user.  
    Minimum length: 1. Maximum length: 40. Example: `Doe`.
*   `displayName` (_string_, nullable) A display name for the user, used in user-facing UI contexts. If omitted or passed as `null`, the server derives the display name from `firstName` and `lastName` joined by a single space (or just `lastName` when `firstName` is not set).  
    Minimum length: 1. Maximum length: 100. Example: `Jane D.`.

### User

Document representing an Account Manager user. Role assignments and directly granted permissions are exposed via dedicated sub-resource endpoints (`/roles`, `/permissions`); they are embedded on this document only when explicitly requested through the `expand` query parameter on `getUsers` or `getUser`. For details, see the `roles` and `permissions` properties.

*   `id` (_string (uuid)_, required, read-only) The unique identifier of the user in UUID format.  
    Example: `42b13c95-f4f5-499b-8931-8a59a17a1456`.
*   `email` (_string (email)_, required) The email address of the user (case-insensitive). Also serves as the user's login identifier. Cannot be modified after creation.  
    Minimum length: 5. Maximum length: 254. Example: `jane.doe@example.com`.
*   `firstName` (_string_, nullable) The first name of the user.  
    Minimum length: 1. Maximum length: 40. Example: `Jane`.
*   `lastName` (_string_, required) The last name (surname) of the user.  
    Minimum length: 1. Maximum length: 40. Example: `Doe`.
*   `displayName` (_string_, required) A display name for the user, used in user-facing UI contexts. Always set and non-empty: whenever no value has been provided or the value has been set to `null`, the server derives a default by joining `firstName` and `lastName` with a single space (only `lastName` when `firstName` is not set).  
    Minimum length: 1. Maximum length: 100. Example: `Jane Doe`.
*   `activationState` (_UserActivationState_, required)
*   `locked` (_boolean_, required) Indicates whether the user account is locked due to too many failed login attempts. A locked user cannot log in until the lock expires or is cleared by an administrator.  
    Example: `false`.
*   `lastLoggedInAt` (_string (date)_, required, read-only, nullable) The date on which the user last successfully logged in. `null` if the user has never logged in.  
    Example: `2026-04-22`.
*   `passwordExpiresAt` (_string (date-time)_, required, read-only, nullable) The date and time at which the user's password expires, based on the Account Manager organization's password policy. `null` for users who have never set a password.  
    Example: `2026-07-22T10:30:00.000Z`.
*   `passwordModifiedAt` (_string (date-time)_, required, read-only, nullable) The date and time at which the user's password was last modified. `null` for users who have never set a password.  
    Example: `2025-11-20T14:20:00.000Z`.
*   `deactivatedAt` (_string (date-time)_, read-only, nullable) The date and time at which the user was deactivated. `null` if the user has never been deactivated.  
    Example: `2026-04-20T12:30:00.000Z`.
*   `createdAt` (_string (date-time)_, required, read-only) The date and time when the user was created.  
    Example: `2025-12-23T00:19:51.685Z`.
*   `lastModifiedAt` (_string (date-time)_, required, read-only, nullable) The date and time when the user was last modified. `null` for users that have not been modified since creation.  
    Example: `2026-03-02T18:46:21.012Z`.
*   `roles` (_array of UserRole_, read-only) The roles currently assigned to the user, in the same representation returned by `GET .../users/{userId}/roles`. Present only when requested via `expand=roles` on `getUsers` or `getUser`; omitted from the response when not requested, and an empty array (`[]`) when requested but the user has no assigned roles.
*   `permissions` (_array of UserPermission_, read-only) The permissions currently granted directly to the user, in the same representation returned by `GET .../users/{userId}/permissions`. Mirrors that sub-resource's `granted` semantics: permissions held only via role assignments are not included. Present only when requested via `expand=permissions` on `getUsers` or `getUser`; omitted from the response when not requested, and an empty array (`[]`) when requested but the user has no directly granted permissions.

### UserAlreadyExistsErrorResponse

Returned when attempting to create a user with an email address that is already in use. Email addresses must be globally unique across all organizations.

Includes all fields of `ErrorResponse`.

*   `email` (_string (email)_)  
    Example: `jane.doe@example.com`.

### InvalidUserCreateErrorResponse

Returned when a user creation request is well-formed but one or more fields fail server-side semantic validation. The `violations` array carries one entry per offending field. The array can be empty if the server doesn't disclose specific failures, for example, when the underlying validation surfaces sensitive details.

Includes all fields of `ErrorResponse`.

*   `violations` (_array of ViolationItem_, required) One entry per field that failed semantic validation. May be empty if the server elects not to disclose specific failures.
    
    _Example_
    
    ```
    [
      {
        "parameter": "email",
        "reason": "Email domain 'example.invalid' is not permitted by organization policy."
      }
    ]
    ```
    

### UserNotFoundErrorResponse

Returned when the specified user does not exist in the Account Manager organization, or when the user exists but is not visible to the caller (per-user visibility may vary with the caller's role). The two cases are deliberately indistinguishable to the caller (existence-hiding): a caller that cannot see a given user must not be able to determine whether that user exists by probing this endpoint.

Includes all fields of `ErrorResponse`.

*   `userId` (_string (uuid)_)  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
*   `organizationId` (_string (uuid)_)  
    Example: `5ed0988a-30e5-4d1d-92f5-0ae1f38762ae`.

### UserDeletionResult

Confirmation payload returned when a user has been permanently deleted. Carries the time at which the delete completed, allowing callers to audit or log the operation without a follow-up request.

Includes all fields of `DeletionResult`.

### UserNotDeactivatedErrorResponse

Returned when attempting to delete a user that is not in the deactivated state.

Includes all fields of `ErrorResponse`.

*   `userId` (_string (uuid)_)  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
*   `currentState` (_UserActivationState_)
*   `requiredState` (_UserActivationState_)

### UserUpdateRequest

Document representing a request to incrementally update an Account Manager user. All fields are optional; only fields present in the request payload will be modified. Fields not listed in the update request are left unchanged. Fields marked as nullable can be cleared by explicitly setting them to `null` in the request. `displayName` is an exception: passing `null` resets it to the server-derived default (`firstName` and `lastName` joined by a single space, or just `lastName` when `firstName` is not set) rather than clearing it.

Don't use this endpoint to update:

*   `email` (the user's email — also used as login — is immutable; to use a different email, create a new user)
*   `activationState` or `locked` (use the dedicated reset / deactivate / delete endpoints)

Manage role assignments and directly granted permissions through the dedicated endpoints `/roles` and `/permissions`, not through this PATCH endpoint.

*   `firstName` (_string_, nullable) The first name of the user.  
    Minimum length: 1. Maximum length: 40. Example: `Jane`.
*   `lastName` (_string_) The last name (surname) of the user.  
    Minimum length: 1. Maximum length: 40. Example: `Smith`.
*   `displayName` (_string_, nullable) A display name for the user, used in user-facing UI contexts. Passing `null` does not clear the field; instead, the server resets `displayName` to the default derived from `firstName` and `lastName` (joined by a single space, or just `lastName` when `firstName` is not set).  
    Minimum length: 1. Maximum length: 100. Example: `Jane S.`.

### InvalidUserUpdateErrorResponse

Returned when a user update request is well-formed but includes one or more fields that cannot be modified through this endpoint (such as `email`, `activationState`, or `locked`), or that otherwise fail server-side semantic validation. The `violations` array carries one entry per offending field. The array can be empty if the server doesn't disclose specific failures, for example, when the underlying validation surfaces sensitive details.

Includes all fields of `ErrorResponse`.

*   `violations` (_array of ViolationItem_, required) One entry per field that was rejected. May be empty if the server elects not to disclose specific failures.
    
    _Example_
    
    ```
    [
      {
        "parameter": "email",
        "reason": "Field 'email' is immutable and cannot be modified through this endpoint."
      },
      {
        "parameter": "locked",
        "reason": "Field 'locked' cannot be modified via update; use the unlock endpoint instead."
      }
    ]
    ```
    

### AssignmentState

Indicates a role's assignment relationship to a specific user:

*   `assigned` — the role is currently assigned to the user.
*   `assignable` — the role is not assigned but the calling administrator can assign it to the user (it is in the server-computed set of candidate roles for the next assignment).

Type: `string`.

Allowed values: `assigned`, `assignable`. Example: `assigned`.

### UserRoles

Non-paginated collection of a user's roles. The result set is bounded — the response always contains the complete list and is not split into pages. By default the collection contains the roles currently assigned to the user; request the assignable set via the `assignmentState` query parameter.

Includes all fields of `ResultBase`.

*   `data` (_array of UserRole_, required) The collection of the user's roles.

### RoleAssignmentRequest

Document representing a role to assign to a user. Per-user resource customization is not available on role assignments. Resources can't be pinned to a role's permissions. Callers that need resources attached for a specific user can grant a permission directly to the user via the directly granted permission endpoints.

*   `id` (_string (uuid)_, required) The unique identifier of the role to assign in UUID format.  
    Example: `7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c`.

### UserRole

A role in the context of a specific user, carrying the role's catalog metadata together with its `assignmentState`, which indicates whether the role is currently assigned to the user or is a candidate the calling administrator can assign. Per-user resource customization is not available on role assignments. Resources can't be pinned to a role's permissions. Callers that need resources attached for a specific user can grant a permission directly to the user via the directly granted permission endpoints.

Includes all fields of `Role`.

*   `assignmentState` (_AssignmentState_, required)

### RoleAlreadyAssignedErrorResponse

Returned when attempting to assign a role that is already assigned to the user.

Includes all fields of `ErrorResponse`.

*   `roleId` (_string (uuid)_)  
    Example: `7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c`.
*   `userId` (_string (uuid)_)  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.

### RoleNotFoundForAssignmentErrorResponse

Returned when a role assignment request references a role that does not exist in the organization.

Includes all fields of `ErrorResponse`.

*   `roleId` (_string (uuid)_)  
    Example: `7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c`.
*   `organizationId` (_string (uuid)_)  
    Example: `5ed0988a-30e5-4d1d-92f5-0ae1f38762ae`.

### InvalidRoleAssignmentErrorResponse

Returned when a role assignment request is well-formed but fails server-side semantic validation. The `violations` array carries one entry per offending field. The array can be empty if the server doesn't disclose specific failures, for example, when the underlying validation surfaces sensitive details.

Includes all fields of `ErrorResponse`.

*   `violations` (_array of ViolationItem_, required) One entry per field that failed semantic validation. May be empty if the server elects not to disclose specific failures.
    
    _Example_
    
    ```
    [
      {
        "parameter": "id",
        "reason": "Value does not match the required format."
      }
    ]
    ```
    

### RoleAssignmentNotFoundErrorResponse

Returned when the role assignment does not exist for the specified user.

Includes all fields of `ErrorResponse`.

*   `userId` (_string (uuid)_)  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
*   `roleId` (_string (uuid)_)  
    Example: `7a3f9c2e-1b4d-4e8f-a6c5-3d2b1e9f0a7c`.

### RoleAssignmentRemovalResult

Confirmation payload returned when a role assignment has been removed from a user. Carries the time at which the removal completed, allowing callers to audit or log the operation without a follow-up request.

Includes all fields of `DeletionResult`.

### InvalidRoleRemovalErrorResponse

Returned when a role removal is well-formed but the resulting user fails server-side semantic validation. The `violations` array carries one entry per offending field. The array can be empty if the server doesn't disclose specific failures, for example, when the underlying validation surfaces sensitive details.

Includes all fields of `ErrorResponse`.

*   `violations` (_array of ViolationItem_, required) One entry per field that failed semantic validation. May be empty if the server elects not to disclose specific failures.
    
    _Example_
    
    ```
    [
      {
        "parameter": "roleId",
        "reason": "This change to the user's access requires additional authorization that was not provided."
      }
    ]
    ```
    

### GrantState

Indicates a permission's or resource's grant relationship to a specific user:

*   `granted` — the permission (or resource) is currently granted directly to the user.
*   `grantable` — it is not currently granted but the calling administrator can grant it (it is in the server-computed set of candidates for the next grant).

Type: `string`.

Allowed values: `granted`, `grantable`. Example: `granted`.

### UserPermissions

Non-paginated collection of a user's directly granted permissions. The result set is bounded. The response always contains the complete list and is not split into pages. By default the collection contains the permissions currently granted directly to the user. Request the grantable set via the `grantState` query parameter.

Includes all fields of `ResultBase`.

*   `data` (_array of UserPermission_, required) The collection of the user's directly granted permissions.

### PermissionGrantRequest

Document representing a permission to directly grant to a user, optionally with initial resources for permissions that support resource constraints.

*   `key` (_PermissionKey_, required)
*   `resources` (_array of ResourceGrantRequest_)
    
    Optional initial resources to grant alongside this permission grant, each identified by its `ref` as returned by `GET /organizations/{organizationId}/users/{userId}/resources` with `grantState=grantable`. Only allowed when the permission's `allowedResourceTypes` is non-empty. Must be omitted or empty for unconstrained permissions.
    
    For a constrained permission, omitting `resources` (or providing an empty array) grants the permission with no resources attached: the grant is inert until resources are added later via `POST .../permissions/{permissionKey}/resources`. An empty array does not confer access to all resources of the allowed types.
    
    _Example_
    
    ```
    [
      {
        "ref": "YjJjX2luc3RhbmNlOmFiY2RfZGV2"
      },
      {
        "ref": "YjJjX2luc3RhbmNlOmFiY2RfcHJk"
      }
    ]
    ```
    

### UserPermission

A permission in the context of a specific user, carrying the permission's catalog metadata together with its `grantState`, which indicates whether the permission is currently granted directly to the user or is a candidate the calling administrator can grant. Permissions held by the user only through role assignments are not represented here as `granted`; they may still appear as `grantable`, since they can be supplemented with a direct grant.

Includes all fields of `Permission`.

*   `grantState` (_GrantState_, required)
*   `resources` (_array of Resource_) The resources currently granted for this directly granted permission. Present only for `granted` permissions whose `allowedResourceTypes` is non-empty; omitted for `grantable` permissions and for unconstrained permissions. May be an empty array if no resources have been granted yet.
    
    _Example_
    
    ```
    [
      {
        "ref": "YjJjX2luc3RhbmNlOmFiY2RfZGV2",
        "id": "abcd_dev",
        "type": "b2c_instance"
      },
      {
        "ref": "YjJjX2luc3RhbmNlOmFiY2RfcHJk",
        "id": "abcd_prd",
        "type": "b2c_instance"
      }
    ]
    ```
    

### PermissionAlreadyGrantedErrorResponse

Returned when attempting to directly grant a permission that is already directly granted to the user. Permissions held only via role assignments do not collide — directly granting the same permission supplements (rather than conflicts with) role-derived grants.

Includes all fields of `ErrorResponse`.

*   `key` (_PermissionKey_)
*   `userId` (_string (uuid)_)  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.

### PermissionNotFoundForGrantErrorResponse

Returned when a permission grant request references a permission that does not exist.

Includes all fields of `ErrorResponse`.

*   `key` (_PermissionKey_)

### ResourcesNotAllowedForPermissionErrorResponse

Returned when one or more resources are provided for a permission that does not support resource constraints (its `allowedResourceTypes` is empty).

Includes all fields of `ErrorResponse`.

*   `key` (_PermissionKey_)

### InvalidResourceTypeForPermissionErrorResponse

Returned when a resource of a type that is not in the permission's `allowedResourceTypes` is provided.

Includes all fields of `ErrorResponse`.

*   `key` (_PermissionKey_)
*   `resourceType` (_ResourceType_)
*   `allowedResourceTypes` (_array of ResourceType_)
    
    _Example_
    
    ```
    [
      "b2c_realm_sandboxes"
    ]
    ```
    

### InvalidResourceReferenceErrorResponse

Returned when a resource reference is well-formed (decodes successfully) but does not correspond to any resource that can be granted for the permission. Distinct from a 404 `ResourceGrantNotFound`, which means the resource exists and could be granted but is not currently granted to the permission for this user.

Includes all fields of `ErrorResponse`.

*   `ref` (_ResourceRef_)

### InvalidPermissionGrantErrorResponse

Returned when a permission grant request is well-formed but fails server-side semantic validation. The `violations` array carries one entry per offending field. The array can be empty if the server doesn't disclose specific failures, for example, when the underlying validation surfaces sensitive details.

Includes all fields of `ErrorResponse`.

*   `violations` (_array of ViolationItem_, required) One entry per field that failed semantic validation. May be empty if the server elects not to disclose specific failures.
    
    _Example_
    
    ```
    [
      {
        "parameter": "key",
        "reason": "Permission 'ecom_user' is restricted by organization policy and may not be directly granted."
      }
    ]
    ```
    

### PermissionGrantNotFoundErrorResponse

Returned when the directly granted permission does not exist for the specified user. Note that a permission held by the user only via a role assignment is not addressable through the directly granted permission endpoints.

Includes all fields of `ErrorResponse`.

*   `userId` (_string (uuid)_)  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
*   `key` (_PermissionKey_)

### PermissionGrantRemovalResult

Confirmation payload returned when a directly granted permission has been removed from a user. Carries the time at which the removal completed, allowing callers to audit or log the operation without a follow-up request.

Includes all fields of `DeletionResult`.

### InvalidPermissionRemovalErrorResponse

Returned when a permission removal is well-formed but the resulting user fails server-side semantic validation. The `violations` array carries one entry per offending field. The array can be empty if the server doesn't disclose specific failures, for example, when the underlying validation surfaces sensitive details.

Includes all fields of `ErrorResponse`.

*   `violations` (_array of ViolationItem_, required) One entry per field that failed semantic validation. May be empty if the server elects not to disclose specific failures.
    
    _Example_
    
    ```
    [
      {
        "parameter": "key",
        "reason": "This change to the user's access requires additional authorization that was not provided."
      }
    ]
    ```
    

### UserResources

Non-paginated, resource-centric collection of a user's resources, aggregated across the directly granted permissions that confer them (one entry per resource, listing its `permissionKeys`). The result set is bounded: the response always contains the complete list and isn't split into pages. By default the collection contains the resources currently granted to the user. Request the grantable set with the `grantState` query parameter, and narrow to a single permission with the `permissionKey` query parameter. Only resources conferred through directly granted permissions are represented.

Includes all fields of `ResultBase`.

*   `data` (_array of UserResource_, required) The collection of the user's resources, one entry per resource.

### ResourceGrantRequest

Request body for granting a resource to a directly granted permission. The `ref` is an opaque resource reference as returned by `GET /organizations/{organizationId}/users/{userId}/resources` with `grantState=grantable`. Use these values as-is. Don't construct or parse them.

*   `ref` (_object_, required) Opaque reference to the resource to grant, as returned by `GET /organizations/{organizationId}/users/{userId}/resources` with `grantState=grantable`. Format and length may change without notice.  
    Example: `YjJjX2luc3RhbmNlOmFiY2RfZGV2`.
    
    Includes all fields of `ResourceRef`.
    
    Example: `YjJjX2luc3RhbmNlOmFiY2RfZGV2`.
    

### Resource

A resource against which a permission is constrained. Identifies the resource value and its type. The `type` field is an open-ended string discriminator so the API can support additional resource types in the future without breaking existing clients. Each resource also carries a `ref`, an opaque reference used to address the resource grant in URLs (for example, when removing a resource from a directly granted permission).

*   `ref` (_object_, required, read-only) Opaque reference to this resource grant. Use this value as-is when addressing the resource in URLs. The format may change without notice, within the documented maximum length, so don't parse or construct these values.  
    Example: `YjJjX2luc3RhbmNlOmFiY2RfZGV2`.
    
    Includes all fields of `ResourceRef`.
    
    Example: `YjJjX2luc3RhbmNlOmFiY2RfZGV2`.
    
*   `id` (_string_, required, read-only)
    
    The identifier of the resource. Its meaning depends on `type`:
    
    *   `b2c_instance`: a B2C Commerce instance identifier (e.g., `abcd_prd`).
    *   `b2c_realm_sandboxes`: a B2C Commerce realm identifier; grants access to all sandbox instances in that realm (e.g., `abcd`).
    
      
    Minimum length: 1. Maximum length: 100. Pattern: ^\[a-z0-9\]+(\[\_-\]\[a-z0-9\]+)\*$. Example: `abcd_prd`.
*   `type` (_object_, required, read-only)
    
    Includes all fields of `ResourceType`.
    

### ResourceAlreadyGrantedErrorResponse

Returned when the specified resource is already granted to the permission for the user.

Includes all fields of `ErrorResponse`.

*   `userId` (_string (uuid)_)  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
*   `key` (_PermissionKey_)
*   `ref` (_ResourceRef_)

### InvalidResourceGrantErrorResponse

Returned when a resource grant request is well-formed but fails server-side semantic validation. The `violations` array carries one entry per offending field. The array can be empty if the server doesn't disclose specific failures, for example, when the underlying validation surfaces sensitive details.

Includes all fields of `ErrorResponse`.

*   `violations` (_array of ViolationItem_, required) One entry per field that failed semantic validation. May be empty if the server elects not to disclose specific failures.
    
    _Example_
    
    ```
    [
      {
        "parameter": "ref",
        "reason": "Resource 'b2c_instance:xxxx_yyy' is restricted by organization policy and may not be granted."
      }
    ]
    ```
    

### ResourceRef

Opaque reference to a resource. Use this value as-is. The format may change without notice, within the documented maximum length, so don't parse or construct it.

Type: `string`.

Minimum length: 1. Maximum length: 1024. Example: `YjJjX2luc3RhbmNlOmFiY2RfZGV2`.

### PermissionResourceGrantRemovalResult

Confirmation payload returned when a resource grant has been removed from a directly granted permission. The resource itself continues to exist and remains grantable elsewhere; only its grant to this permission was removed. Carries the time at which the removal completed, allowing callers to audit or log the operation without a follow-up request.

Includes all fields of `DeletionResult`.

### ResourceGrantNotFoundErrorResponse

Returned when the resource grant does not exist for the specified directly granted permission and user.

Includes all fields of `ErrorResponse`.

*   `userId` (_string (uuid)_)  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.
*   `key` (_PermissionKey_)
*   `resourceRef` (_ResourceRef_)

### InvalidResourceRemovalErrorResponse

Returned when a resource removal is well-formed but the resulting user fails server-side semantic validation. The `violations` array carries one entry per offending field. The array can be empty if the server doesn't disclose specific failures, for example, when the underlying validation surfaces sensitive details.

Includes all fields of `ErrorResponse`.

*   `violations` (_array of ViolationItem_, required) One entry per field that failed semantic validation. May be empty if the server elects not to disclose specific failures.
    
    _Example_
    
    ```
    [
      {
        "parameter": "resourceRef",
        "reason": "This change to the user's access requires additional authorization that was not provided."
      }
    ]
    ```
    

### UserActionNotAllowedErrorResponse

Returned when an action on a user is rejected by a business rule or policy constraint. The `violations` array carries one entry per blocked check. The array can be empty if the server doesn't disclose specific failures.

Includes all fields of `ErrorResponse`.

*   `violations` (_array of ViolationItem_, required) One entry per validation that failed. May be empty if the server elects not to disclose specific failures.
    
    _Example_
    
    ```
    [
      {
        "parameter": "userId",
        "reason": "The user account is under a security hold and cannot be modified."
      }
    ]
    ```
    

### UserAlreadyDeactivatedErrorResponse

Returned when attempting to deactivate a user that is already deactivated.

Includes all fields of `ErrorResponse`.

*   `userId` (_string (uuid)_)  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.

### UserAlreadyUnlockedErrorResponse

Returned when attempting to unlock a user that is not locked.

Includes all fields of `ErrorResponse`.

*   `userId` (_string (uuid)_)  
    Example: `a7f3e2c1-4b5a-4789-8123-456789abcdef`.

### ViolationItem

A single validation or business-rule failure. The owning `violations` array describes the kind of failures it carries and provides a context-specific example.

*   `parameter` (_string_, required) Identifies the field, parameter, or constraint that the failure relates to. The exact form depends on the owning error type — for example, a request parameter or body field name (dot-path for nested fields), or a server-side business rule that is not derived from the request payload.  
    Minimum length: 1. Maximum length: 256. Example: `email`.
*   `reason` (_string_, required) Human-readable explanation of why the entry failed validation.  
    Minimum length: 1. Maximum length: 1024. Example: `Value does not match the required email format.`.

### PaginatedResultBase

Schema defining generic pageable result. Each response schema of a resource requiring pagination should extend this schema. If you use this extend this schema directly, it needs to be defined what data is returned. Allowed names for the data field is `data`.

Includes all fields of `ResultBase`.

*   `offset` (_Offset_, required)

### ResourceType

The type of a resource. Open-ended string; values are normalized to lowercase snake\_case. Currently defined values include:

*   `b2c_instance` — a specific B2C Commerce instance.
*   `b2c_realm_sandboxes` — all sandbox instances within a B2C Commerce realm. Additional values may be introduced over time; clients should treat unknown values as opaque rather than rejecting them.

Type: `string`.

Minimum length: 1. Maximum length: 100. Pattern: ^\[a-z0-9\]+(\_\[a-z0-9\]+)\*$. Example: `b2c_instance`.

### DeletionResult

Base confirmation payload returned by delete and removal operations. Carries the server-authoritative time at which the operation completed, so callers can audit or log it without a follow-up request. The body is intentionally minimal; operation-specific result schemas extend this base and additional fields may be added in future without a breaking change.

*   `deletedAt` (_string (date-time)_, required, read-only) The date and time at which the operation completed.  
    Example: `2026-04-23T11:30:00.000Z`.

### ResultBase

Schema defining generic list result. Each response schema of a resource requiring a list response should extend this schema. Additionally it needs to be defined what data is returned.

*   `limit` (_integer (int32)_, required) Maximum records to retrieve per request. The limit with its constraints (minimum, maximum, default) is defined by the request parameter `limit` of the endpoint returning this schema.  
    Example: `10`.
*   `total` (_Total_, required)

### UserResource

A resource in the context of a specific user, aggregated across the directly granted permissions that confer it. Carries the resource's identity and its opaque `ref` together with its `grantState` and the `permissionKeys` of the permissions through which the resource is granted to the user (`granted`) or could be granted (`grantable`). The `ref` is the resource's stable, permission-independent identifier and is used to address the resource in the permission-scoped grant and removal endpoints.

Includes all fields of `Resource`.

*   `grantState` (_GrantState_, required)
*   `permissionKeys` (_array of PermissionKey_, required) The keys of the directly granted permissions through which this resource is granted to the user (when `grantState` is `granted`) or could be granted by the calling administrator (when `grantState` is `grantable`). Never empty.  
    Minimum items: 1.
    
    _Example_
    
    ```
    [
      "ecom_user",
      "logcenter_user"
    ]
    ```
    

### Offset

The zero-based index of the first hit/data to include in the result.

Type: `integer (int32)`.

Default: `0`. Minimum: 0. Example: `0`.

### Total

The total number of hits that match the search's criteria. This can be greater than the number of results returned as search results are pagenated.

Type: `integer (int32)`.

Default: `0`. Minimum: 0. Example: `10`.