---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c8ae93f7057a29af0670cf70e05cc3dc3ffb9664a65b5da769c40a28434d2da
title: Logs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/references/generated-api-specs/logs.md
canonical_url: https://developer.salesforce.com/docs/commerce/commerce-api/references/logs
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3e36035b600f1ac358a99a08017c23784f4bfb47a291b4f2363f82abe64308e
products:
  - B2C Commerce
---
Logs

# Logs

[Download API specification](https://developer.salesforce.com/static/commercecloud/commerce-api/logs/logs-oas-v1-public.yaml)

## API Overview

The Logs API provides programmatic access to Salesforce Commerce Cloud application logs. It exposes the same log data available in the LogCenter Web UI as a stateless, well-typed HTTP contract for investigation, monitoring integrations, and autonomous LLM-agent triage and summarisation workflows.

This is an Admin API: it is intended for operators, SRE teams, and machine clients (SIEMs, monitoring agents, partner integrations) acting on behalf of a customer organization, not for storefront shoppers.

> **Note:** The Logs API is currently in a closed beta. To request access, please contact your account manager.

### Endpoints

The API exposes three operations, all scoped to a single log `category` (in v1 the only supported value is `application`):

*   **`POST /organizations/{organizationId}/{category}/log-entries/search`** — search log entries with a typed query grammar
*   **`GET /organizations/{organizationId}/{category}/log-entries/{logEntryId}`** — retrieve a single log entry by its opaque identifier
*   **`GET /organizations/{organizationId}/{category}/stack-traces/{stackTraceId}/log-entries`** — retrieve all log entries correlated with a stack-trace UUID

### Key Features

*   **Typed query grammar** — keywords, positive and negative field filters, severity, log-category, thread, and correlation IDs (`activityId`, `requestId`, `sessionId`, `externalId`)
*   **Advanced query (LCQL subset)** — optional `advanced` field on search accepts a hardened subset of LogCenter Query Language for cases the typed grammar cannot express (phrase, wildcard, fuzzy, regex, cross-field OR); pre-parsed and validated before dispatch
*   **Time-range bounded** — every search is bounded by a caller-supplied `from` and `to` window; `to − from` must not exceed 1 day
*   **Pagination** — `offset` and `limit` only; `offset` defaults to 0, `limit` defaults to 100 and is capped at 500, and `offset + limit` must not exceed 10,000
*   **Stack-trace correlation** — one endpoint returns every log entry tied to a given stack-trace UUID, a common agent triage entry-point
*   **Deterministic contracts** — stable field names, RFC 7807 error envelopes, and no hidden session state, so agents can reliably use the API as a tool

### Authentication & Authorization

This API uses standard SCAPI authentication mechanisms:

*   **OAuth 2.0** (`AmOAuth2`) with the SCAPI gateway
*   **Organization-scoped access** — SCAPI Gateway authorizes the caller for the requested organization before forwarding the request; Logs API derives an immutable `tenant.id` filter from that authorized path value

Every data access operation applies a server-generated stored `tenant.id` constraint derived solely from the gateway-authorized path `organizationId`. Request fields, response fields such as `instanceId`, and pagination values cannot select or broaden tenant data. Logs API does not look up organizations; an organization with no matching retained log documents produces an empty collection response.

Required OAuth scope:

*   `sfcc.logs` — read access to log entries

### Time-Range Constraints

Two backend-enforced constraints bound every search request:

*   **Maximum lookback:** `from` must not resolve to a time more than 15 days before the request.
*   **Maximum window:** `to - from` must not exceed 1 day. Requests that exceed this return `400 Bad Request`.

### Pagination Consistency

Pagination is stateless and non-snapshot. Each page is evaluated against the current log-store index state. Although the API sorts entries deterministically by timestamp, index, and document identifier for an individual request, entries that are indexed, refreshed, or removed between requests can shift subsequent offsets. A fixed `from` and `to` window reduces movement but does not prevent late-arriving entries within that window from appearing between page requests.

Consequently, page-by-page traversal is not guaranteed to return a complete, duplicate-free export of a result set. Use the API for bounded search, investigation, and monitoring workflows; do not rely on offset pagination as an exactly-once or archival export protocol.

### Rate Limits and Overload Protection

The service applies its rate limit per OAuth token. Every response includes `X-RateLimit-Limit`, `X-RateLimit-Remaining`, and `X-RateLimit-Reset`. If the limit is exceeded, the API returns `429 Too Many Requests` with a `Retry-After` header; clients should wait for that duration before retrying.

Rate limiting isolates sustained noisy-client traffic. Separately, the service uses load shedding and circuit breakers to protect shared OpenSearch capacity during regional overload.

### Use Cases

#### Keyword search over the last hour

```json
POST /organizations/f_ecom_zzxy_prd/application/log-entries/search
{
  "keywords": "OutOfMemoryError",
  "from": 1672527600,
  "to": 1672531200
}
```

#### Refine by severity and correlation identifier

```json
POST /organizations/f_ecom_zzxy_prd/application/log-entries/search?offset=500&limit=500
{
  "severity": ["error", "fatal"],
  "filter": { "requestId": ["req-abc-123"] },
  "from": 1672527600,
  "to": 1672531200
}
```

#### Negative filter (exclude noisy classes)

```json
POST /organizations/f_ecom_zzxy_prd/application/log-entries/search
{
  "keywords": "timeout",
  "notFilter": { "category": ["com.example.NoisyClass"] },
  "from": 1672527600,
  "to": 1672531200
}
```

#### Advanced query (LCQL subset) for cross-field OR

```json
POST /organizations/f_ecom_zzxy_prd/application/log-entries/search
{
  "advanced": "stackTrace:(\"NullPointerException\") AND thread:pipeline-executor",
  "from": 1672527600,
  "to": 1672531200
}
```

#### Offset paging

```json
POST /organizations/f_ecom_zzxy_prd/application/log-entries/search
{
  "keywords": "OutOfMemoryError",
  "from": 1672527600,
  "to": 1672531200
}
```

#### Fetch a single log entry

```
GET /organizations/f_ecom_zzxy_prd/application/log-entries/log_01JH8X4Z6Q9V2M7C3K5R1T8Y0P
```

#### List every log entry for a stack-trace UUID

```
GET /organizations/f_ecom_zzxy_prd/application/stack-traces/97f5df24266ea22022c51b5298ebaea5/log-entries?from=1672527600&to=1672531200
```

**Version:** 1.0.0

## Servers

*   `https://{shortCode}.api.commercecloud.salesforce.com/observability/logs/v1`
    *   `shortCode (default shortCode) Tenant-specific short code`

## Security

*   `AmOAuth2` (oauth2) Account Manager OAuth 2.0 bearer-token authentication.
    *   OAuth flow clientCredentials (tokenUrl: https://account.demandware.com/dwsso/oauth2/access\_token)
    *   Scope sfcc.logs: logs READONLY
    *   OAuth flow authorizationCode (authorizationUrl: https://account.demandware.com/dwsso/oauth2/authorize, tokenUrl: https://account.demandware.com/dwsso/oauth2/access\_token, refreshUrl: https://account.demandware.com/dwsso/oauth2/access\_token)

## Operations

### POST Search log entries

`POST /organizations/{organizationId}/{category}/log-entries/search`

Operation ID: `searchLogEntries`. Tags: Log Entries. Security: AmOAuth2 (sfcc.logs).

Search application log entries within a bounded time window using a typed query grammar. Results are returned in descending `timestamp` order (most recent first). SCAPI Gateway authenticates and authorizes access to the path `organizationId` before the request reaches this service. The service derives a concrete tenant identifier from that organizationId and applies it as a non-user-controllable stored `tenant.id` constraint. Typed filters and `advanced` clauses cannot broaden, negate, replace, or remove this constraint.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `category` (path, LogCategory, required) Log category. In v1 the only supported value is `application`; any other value returns `400 Bad Request`. The path segment is retained for forward compatibility with future categories.
*   `limit` (query, integer (int32)) Number of records to retrieve per request. Must be between 1 (minimum) and 500 (maximum). Defaults to 100.  
    Default: `100`. Minimum: 1. Maximum: 500.
*   `offset` (query, integer (int32)) Used to retrieve the results based on a particular resource offset.  
    Default: `0`. Minimum: 0.

#### Request body (required)

Media type: `application/json`. Schema: `LogEntrySearchRequest`.

_Example: KeywordSearchExample_ Keyword search over the last hour bounded by severity

```
{
  "keywords": "OutOfMemoryError",
  "severity": [
    "error",
    "fatal"
  ],
  "from": 1672527600,
  "to": 1672531200
}
```

_Example: CorrelationLookupExample_ Look up entries for a specific request id

```
{
  "filter": {
    "requestId": [
      "req-abc-123"
    ]
  },
  "from": 1672527600,
  "to": 1672531200
}
```

_Example: AdvancedQueryExample_ Advanced query (LCQL subset) for cross-field OR

```
{
  "advanced": "stackTrace:(\"NullPointerException\") AND thread:pipeline-executor",
  "from": 1672527600,
  "to": 1672531200
}
```

#### Responses

*   **200** Successfully retrieved a page of log entries.
    
    Media type: `application/json`. Schema: `LogEntryResult`.
    
    _Example: LogEntrySearchResponseExample_ Search result with three log entries
    
    ```
    {
      "offset": 0,
      "limit": 100,
      "total": 4271,
      "totalIsApproximate": false,
      "data": [
        {
          "logEntryId": "log_01JH8X4Z6Q9V2M7C3K5R1T8Y0P",
          "timestamp": 1672531199000,
          "severity": "error",
          "category": "com.demandware.commerce.OrderMgr",
          "thread": "http-nio-8080-exec-3",
          "message": "OutOfMemoryError while processing order 12345",
          "stackTraceId": "97f5df24266ea22022c51b5298ebaea5",
          "requestId": "req-abc-123",
          "sessionId": "sess-42-def",
          "instanceId": "f_ecom_zzxy_prd"
        },
        {
          "logEntryId": "log_01JH8X5A3N6W4P8D2M7R9T1Y0Q",
          "timestamp": 1672531200000,
          "severity": "warn",
          "category": "com.demandware.commerce.PaymentGateway",
          "thread": "http-nio-8080-exec-7",
          "message": "Retrying payment authorization (attempt 2 of 3)",
          "requestId": "req-abc-124",
          "sessionId": "sess-42-def",
          "instanceId": "f_ecom_zzxy_prd"
        },
        {
          "logEntryId": "log_01JH8X6B4P7W5Q9E3N8S0U2Z1R",
          "timestamp": 1786562882542,
          "severity": "info",
          "category": "internal",
          "thread": "SystemJobThread|...",
          "instanceId": "bjls_dev"
        }
      ]
    }
    ```
    
*   **400**
    
    Bad request. Returned in one of four typed shapes; see the `oneOf` for the specific discriminator (problem+json `type`):
    
    *   `.../bad-request` — malformed body, unknown field, mutually exclusive pagination options.
    *   `.../invalid-time-range` — `from` not earlier than `to`, window exceeds 1 day, or `from` more than 15 days back.
    *   `.../invalid-advanced-query` — `advanced` fails pre-dispatch validation (syntax, unknown alias, shape-of-query cap violation).
    *   `.../unknown-category` — `{category}` path segment is not a supported value.
    
    Media type: `application/problem+json`. Schema: `InvalidRequestErrorResponse | InvalidTimeRangeErrorResponse | InvalidAdvancedQueryErrorResponse | UnknownCategoryErrorResponse`.
    
    One of: `InvalidRequestErrorResponse`, `InvalidTimeRangeErrorResponse`, `InvalidAdvancedQueryErrorResponse`, `UnknownCategoryErrorResponse`.
    
    _Example: InvalidRequestParameterExample_
    
    ```
    {
      "title": "Bad Request",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/bad-request",
      "detail": "Invalid request parameter 'limit'. Must be between 1 and 500.",
      "parameter": "limit"
    }
    ```
    
    _Example: InvalidTimeRangeExample_
    
    ```
    {
      "title": "Bad Request",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-time-range",
      "detail": "Invalid time range: 'from' (1672534800) must be earlier than 'to' (1672531200), and 'to' minus 'from' must not exceed 1 day.",
      "fromValue": 1672534800,
      "toValue": 1672531200
    }
    ```
    
    _Example: InvalidAdvancedQueryExample_
    
    ```
    {
      "title": "Bad Request",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-advanced-query",
      "detail": "Invalid advanced query: unknown field alias 'foo'. Accepted aliases: text, stackTrace, stackTraceUUID, category, thread, activityID, requestID, sessionID, externalID.",
      "reason": "unknown-field",
      "token": "foo"
    }
    ```
    
    _Example: UnknownCategoryExample_
    
    ```
    {
      "title": "Bad Request",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unknown-category",
      "detail": "Unknown log category 'audit'. Supported values: application.",
      "category": "audit"
    }
    ```
    
    _Example: InvalidRequestErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-request",
      "detail": "Invalid request parameter 'limit'.",
      "title": "Invalid Request"
    }
    ```
    
    _Example: InvalidTimeRangeErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-time-range",
      "detail": "Invalid time range: 'from' (1672534800) must be earlier than 'to' (1672531200), and 'to' minus 'from' must not exceed 1 day.",
      "title": "Invalid Time Range"
    }
    ```
    
    _Example: InvalidAdvancedQueryErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-advanced-query",
      "detail": "Invalid advanced query: unknown-field.",
      "title": "Invalid Advanced Query"
    }
    ```
    
    _Example: UnknownCategoryErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unknown-category",
      "detail": "Unknown log category 'audit'.",
      "title": "Unknown Category"
    }
    ```
    
*   **401** Your access token is invalid or expired and can't be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `UnauthorizedErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Authentication credentials are invalid or missing."
    }
    ```
    
    _Example: UnauthorizedErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Authentication credentials are invalid or missing.",
      "title": "Unauthorized"
    }
    ```
    
*   **403** Forbidden. Your access token is valid, but you don't have the required permissions to access the resource.
    
    Media type: `application/problem+json`. Schema: `ForbiddenErrorResponse`.
    
    _Example: ForbiddenExample_
    
    ```
    {
      "title": "Forbidden",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access denied to observability logs for organization 'f_ecom_zzxy_prd'.",
      "organizationId": "f_ecom_zzxy_prd"
    }
    ```
    
    _Example: ForbiddenErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "detail": "Access denied to observability logs for organization 'f_ecom_zzxy_prd'.",
      "title": "Forbidden"
    }
    ```
    
*   **429** The user has sent too many requests in a given amount of time ("rate limiting")
    
    Headers:
    
    *   `Retry-After` (string)
    
    Media type: `application/problem+json`. Schema: `object`.
    
    *   `title` (_string_) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization.  
        Example: `You do not have enough credit.`.
    *   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `https://example.com/probs/out-of-credit`.
    *   `detail` (_string_) A human-readable explanation specific to this occurrence of the problem.  
        Example: `Your current balance is 30, but that costs 50.`.
    *   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `/account/12345/msgs/abc`.
    
    _Example_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/too-many-requests",
      "title": "Too Many Requests",
      "detail": "You have performed too many requests in a short period of time."
    }
    ```
    

### GET Get a single log entry

`GET /organizations/{organizationId}/{category}/log-entries/{logEntryId}`

Operation ID: `getLogEntry`. Tags: Log Entries. Security: AmOAuth2 (sfcc.logs).

Retrieve a single log entry by the opaque `logEntryId` returned by a prior search or stack-trace result. The identifier is an API-owned, tenant-bound reference; callers must not infer a storage location or identifier format from it. The service returns a document only when the reference resolves within the concrete tenant derived from the gateway-authorized path `organizationId`. A reference that is invalid, expired by retention, or belongs to another tenant returns `log-entry-not-found` without revealing ownership information.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `category` (path, LogCategory, required) Log category. In v1 the only supported value is `application`; any other value returns `400 Bad Request`. The path segment is retained for forward compatibility with future categories.
*   `logEntryId` (path, LogEntryId, required) Opaque log-entry reference returned by a prior collection result.

#### Responses

*   **200** Successfully retrieved a single log entry.
    
    Media type: `application/json`. Schema: `LogEntry`.
    
    _Example: LogEntryResponseExample_ Single log entry retrieved by opaque logEntryId
    
    ```
    {
      "logEntryId": "log_01JH8X4Z6Q9V2M7C3K5R1T8Y0P",
      "timestamp": 1672531199000,
      "severity": "error",
      "category": "com.demandware.commerce.OrderMgr",
      "thread": "http-nio-8080-exec-3",
      "message": "OutOfMemoryError while processing order 12345",
      "stackTrace": "java.lang.OutOfMemoryError: Java heap space\n\tat com.demandware.commerce.OrderMgr.processOrder(OrderMgr.java:142)\n\t...",
      "stackTraceId": "97f5df24266ea22022c51b5298ebaea5",
      "requestId": "req-abc-123",
      "sessionId": "sess-42-def",
      "instanceId": "f_ecom_zzxy_prd",
      "fields": {
        "orderNo": "12345",
        "customerNo": "cust-987"
      }
    }
    ```
    
    _Example: LogEntryWithoutMessageResponseExample_ Single log entry without message text in the underlying log document
    
    ```
    {
      "logEntryId": "log_01JH8X6B4P7W5Q9E3N8S0U2Z1R",
      "timestamp": 1786562882542,
      "severity": "info",
      "category": "internal",
      "thread": "SystemJobThread|...",
      "instanceId": "bjls_dev"
    }
    ```
    
*   **400**
    
    Bad request. Returned in one of four typed shapes; see the `oneOf` for the specific discriminator (problem+json `type`):
    
    *   `.../bad-request` — malformed body, unknown field, mutually exclusive pagination options.
    *   `.../invalid-time-range` — `from` not earlier than `to`, window exceeds 1 day, or `from` more than 15 days back.
    *   `.../invalid-advanced-query` — `advanced` fails pre-dispatch validation (syntax, unknown alias, shape-of-query cap violation).
    *   `.../unknown-category` — `{category}` path segment is not a supported value.
    
    Media type: `application/problem+json`. Schema: `InvalidRequestErrorResponse | InvalidTimeRangeErrorResponse | InvalidAdvancedQueryErrorResponse | UnknownCategoryErrorResponse`.
    
    One of: `InvalidRequestErrorResponse`, `InvalidTimeRangeErrorResponse`, `InvalidAdvancedQueryErrorResponse`, `UnknownCategoryErrorResponse`.
    
    _Example InvalidRequestParameterExample: same as POST /organizations/{organizationId}/{category}/log-entries/search 400 response._
    
    _Example InvalidTimeRangeExample: same as POST /organizations/{organizationId}/{category}/log-entries/search 400 response._
    
    _Example InvalidAdvancedQueryExample: same as POST /organizations/{organizationId}/{category}/log-entries/search 400 response._
    
    _Example UnknownCategoryExample: same as POST /organizations/{organizationId}/{category}/log-entries/search 400 response._
    
    _Example InvalidTimeRangeErrorResponseExample: same as POST /organizations/{organizationId}/{category}/log-entries/search 400 response._
    
    _Example InvalidAdvancedQueryErrorResponseExample: same as POST /organizations/{organizationId}/{category}/log-entries/search 400 response._
    
    _Example: InvalidRequestErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-request",
      "detail": "Invalid request parameter 'limit'.",
      "title": "Invalid Request"
    }
    ```
    
    _Example: UnknownCategoryErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unknown-category",
      "detail": "Unknown log category 'audit'.",
      "title": "Unknown Category"
    }
    ```
    
*   **401** Your access token is invalid or expired and can't be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `UnauthorizedErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Authentication credentials are invalid or missing."
    }
    ```
    
    _Example: UnauthorizedErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Authentication credentials are invalid or missing.",
      "title": "Unauthorized"
    }
    ```
    
*   **403** Forbidden. Your access token is valid, but you don't have the required permissions to access the resource.
    
    Media type: `application/problem+json`. Schema: `ForbiddenErrorResponse`.
    
    _Example ForbiddenExample: same as POST /organizations/{organizationId}/{category}/log-entries/search 403 response._
    
    _Example ForbiddenErrorResponseExample: same as POST /organizations/{organizationId}/{category}/log-entries/search 403 response._
    
*   **404** No document matching the supplied opaque `logEntryId` exists within the concrete stored `tenant.id` derived from the gateway-authorized path `organizationId`. This includes missing, retained-expired, and foreign-tenant documents without disclosing which condition applies.
    
    Media type: `application/problem+json`. Schema: `LogEntryNotFoundErrorResponse`.
    
    _Example: LogEntryNotFoundExample_
    
    ```
    {
      "title": "Not Found",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/log-entry-not-found",
      "detail": "Log entry 'log_01JH8X4Z6Q9V2M7C3K5R1T8Y0P' not found.",
      "logEntryId": "log_01JH8X4Z6Q9V2M7C3K5R1T8Y0P"
    }
    ```
    
    _Example: LogEntryNotFoundErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/log-entry-not-found",
      "detail": "Log entry 'log_01JH8X4Z6Q9V2M7C3K5R1T8Y0P' not found.",
      "title": "Log Entry Not Found"
    }
    ```
    
*   **429** The user has sent too many requests in a given amount of time ("rate limiting")
    
    Headers:
    
    *   `Retry-After` (string)
    
    Media type: `application/problem+json`. Schema: `object`.
    
    *   `title` (_string_) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization.  
        Example: `You do not have enough credit.`.
    *   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `https://example.com/probs/out-of-credit`.
    *   `detail` (_string_) A human-readable explanation specific to this occurrence of the problem.  
        Example: `Your current balance is 30, but that costs 50.`.
    *   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `/account/12345/msgs/abc`.
    
    _Example_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/too-many-requests",
      "title": "Too Many Requests",
      "detail": "You have performed too many requests in a short period of time."
    }
    ```
    

### GET Get log entries for a stack trace

`GET /organizations/{organizationId}/{category}/stack-traces/{stackTraceId}/log-entries`

Operation ID: `getStackTraceLogEntries`. Tags: Stack Traces. Security: AmOAuth2 (sfcc.logs).

Retrieve all log entries correlated with a given stack-trace UUID within a bounded time window. Results are returned in descending `timestamp` order (most recent first). When no entries match the stack-trace UUID in the requested window, the response is `200` with an empty `data` array and `total` of `0`. SCAPI Gateway authenticates and authorizes access to the path `organizationId` before the request reaches this service. The service derives a concrete tenant identifier from that organizationId and applies it as a non-user-controllable stored `tenant.id` constraint.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `category` (path, LogCategory, required) Log category. In v1 the only supported value is `application`; any other value returns `400 Bad Request`. The path segment is retained for forward compatibility with future categories.
*   `stackTraceId` (path, StackTraceId, required) Stack-trace UUID. Correlates one-to-many log entries emitted by the same exception across services.
*   `from` (query, integer (int64), required) Start time for the query window, expressed as a Unix epoch timestamp in seconds.  
    Minimum: 1. Example: `1672527600`.
*   `to` (query, integer (int64), required) End time for the query window, expressed as a Unix epoch timestamp in seconds.  
    Minimum: 1. Example: `1672531200`.
*   `limit` (query, integer (int32)) Number of records to retrieve per request. Must be between 1 (minimum) and 500 (maximum). Defaults to 100.  
    Default: `100`. Minimum: 1. Maximum: 500.
*   `offset` (query, integer (int32)) Used to retrieve the results based on a particular resource offset.  
    Default: `0`. Minimum: 0.

#### Responses

*   **200** Successfully retrieved log entries correlated with the stack-trace UUID.
    
    Media type: `application/json`. Schema: `LogEntryResult`.
    
    _Example: StackTraceLogEntriesResponseExample_ All log entries correlated with a stack-trace UUID
    
    ```
    {
      "offset": 0,
      "limit": 100,
      "total": 3,
      "totalIsApproximate": false,
      "data": [
        {
          "logEntryId": "log_01JH8X4Z6Q9V2M7C3K5R1T8Y0P",
          "timestamp": 1672531199000,
          "severity": "error",
          "category": "com.demandware.commerce.OrderMgr",
          "thread": "http-nio-8080-exec-3",
          "message": "OutOfMemoryError while processing order 12345",
          "stackTraceId": "97f5df24266ea22022c51b5298ebaea5",
          "requestId": "req-abc-123",
          "instanceId": "f_ecom_zzxy_prd"
        },
        {
          "logEntryId": "log_01JH8X7C5Q8X6R0F4P9T1V3A2S",
          "timestamp": 1672531199050,
          "severity": "error",
          "category": "com.demandware.commerce.OrderPipeline",
          "thread": "http-nio-8080-exec-3",
          "message": "Order pipeline aborted due to upstream OutOfMemoryError",
          "stackTraceId": "97f5df24266ea22022c51b5298ebaea5",
          "requestId": "req-abc-123",
          "instanceId": "f_ecom_zzxy_prd"
        },
        {
          "logEntryId": "log_01JH8X8D6R9Y7S1G5Q0U2W4B3T",
          "timestamp": 1672531199100,
          "severity": "warn",
          "category": "com.demandware.commerce.PipelineDispatcher",
          "thread": "http-nio-8080-exec-3",
          "message": "Rolling back active transaction after fatal pipeline error",
          "stackTraceId": "97f5df24266ea22022c51b5298ebaea5",
          "requestId": "req-abc-123",
          "instanceId": "f_ecom_zzxy_prd"
        }
      ]
    }
    ```
    
    _Example: EmptyStackTraceLogEntriesResponseExample_ No log entries correlate with the stack-trace UUID in the requested window
    
    ```
    {
      "offset": 0,
      "limit": 100,
      "total": 0,
      "totalIsApproximate": false,
      "totalIsCapped": false,
      "data": []
    }
    ```
    
*   **400**
    
    Bad request. Returned in one of four typed shapes; see the `oneOf` for the specific discriminator (problem+json `type`):
    
    *   `.../bad-request` — malformed body, unknown field, mutually exclusive pagination options.
    *   `.../invalid-time-range` — `from` not earlier than `to`, window exceeds 1 day, or `from` more than 15 days back.
    *   `.../invalid-advanced-query` — `advanced` fails pre-dispatch validation (syntax, unknown alias, shape-of-query cap violation).
    *   `.../unknown-category` — `{category}` path segment is not a supported value.
    
    Media type: `application/problem+json`. Schema: `InvalidRequestErrorResponse | InvalidTimeRangeErrorResponse | InvalidAdvancedQueryErrorResponse | UnknownCategoryErrorResponse`.
    
    One of: `InvalidRequestErrorResponse`, `InvalidTimeRangeErrorResponse`, `InvalidAdvancedQueryErrorResponse`, `UnknownCategoryErrorResponse`.
    
    _Example InvalidRequestParameterExample: same as POST /organizations/{organizationId}/{category}/log-entries/search 400 response._
    
    _Example InvalidTimeRangeExample: same as POST /organizations/{organizationId}/{category}/log-entries/search 400 response._
    
    _Example InvalidAdvancedQueryExample: same as POST /organizations/{organizationId}/{category}/log-entries/search 400 response._
    
    _Example UnknownCategoryExample: same as POST /organizations/{organizationId}/{category}/log-entries/search 400 response._
    
    _Example InvalidTimeRangeErrorResponseExample: same as POST /organizations/{organizationId}/{category}/log-entries/search 400 response._
    
    _Example InvalidAdvancedQueryErrorResponseExample: same as POST /organizations/{organizationId}/{category}/log-entries/search 400 response._
    
    _Example: InvalidRequestErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-request",
      "detail": "Invalid request parameter 'limit'.",
      "title": "Invalid Request"
    }
    ```
    
    _Example: UnknownCategoryErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unknown-category",
      "detail": "Unknown log category 'audit'.",
      "title": "Unknown Category"
    }
    ```
    
*   **401** Your access token is invalid or expired and can't be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `UnauthorizedErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "title": "Unauthorized",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Authentication credentials are invalid or missing."
    }
    ```
    
    _Example: UnauthorizedErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "detail": "Authentication credentials are invalid or missing.",
      "title": "Unauthorized"
    }
    ```
    
*   **403** Forbidden. Your access token is valid, but you don't have the required permissions to access the resource.
    
    Media type: `application/problem+json`. Schema: `ForbiddenErrorResponse`.
    
    _Example ForbiddenExample: same as POST /organizations/{organizationId}/{category}/log-entries/search 403 response._
    
    _Example ForbiddenErrorResponseExample: same as POST /organizations/{organizationId}/{category}/log-entries/search 403 response._
    
*   **429** The user has sent too many requests in a given amount of time ("rate limiting")
    
    Headers:
    
    *   `Retry-After` (string)
    
    Media type: `application/problem+json`. Schema: `object`.
    
    *   `title` (_string_) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization.  
        Example: `You do not have enough credit.`.
    *   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `https://example.com/probs/out-of-credit`.
    *   `detail` (_string_) A human-readable explanation specific to this occurrence of the problem.  
        Example: `Your current balance is 30, but that costs 50.`.
    *   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `/account/12345/msgs/abc`.
    
    _Example_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/too-many-requests",
      "title": "Too Many Requests",
      "detail": "You have performed too many requests in a short period of time."
    }
    ```
    

## Schemas

### OrganizationId

An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).

Type: `string`.

Pattern: ^f\_ecom\_\[a-z\]{4}\_(prd|stg|dev|s\[0-9\]{2}|\[0-9\]{3})$. Example: `f_ecom_zzxy_prd`.

### LogCategory

Log category. In v1 the only value is `application`.

Type: `string`.

Allowed values: `application`. Example: `application`.

### LogEntrySearchRequest

Search request for log entries. Every request MUST specify a bounded time window via `from` and `to` (Unix epoch seconds). The window is subject to two constraints:

*   `from` MUST NOT resolve to a time more than 15 days before the request.
*   `to - from` MUST NOT exceed 1 day.

Requests violating either constraint return `400 Bad Request`. Pagination uses only the `offset` and `limit` query parameters added by `x-scapi-pagination`; these values are not part of this request body.

*   `keywords` (_string_) Free-text keyword search. Matched against `message` and `stackTrace` using the log store's default analyzer. Multiple whitespace-delimited tokens are combined with AND semantics.  
    Minimum length: 1. Maximum length: 1024. Example: `OutOfMemoryError`.
*   `filter` (_object_) Positive typed filter. Log entries must match every key/value pair defined here (AND across keys, OR within a key).
    
    Includes all fields of `TypedFilter`.
    
*   `notFilter` (_object_) Negative typed filter. Each key produces an independent exclusion: an entry is excluded when it matches any value for any supplied key. For example, `{"severity":["error"],"thread":["worker"]}` excludes all error entries and all worker-thread entries; equivalently, `NOT (severity = error OR thread = worker)`.
    
    Includes all fields of `TypedFilter`.
    
*   `severity` (_array of LogSeverity_) Shorthand for `filter.severity`. If both are supplied, the values are merged (union) and the resulting set is applied as a positive filter.  
    Minimum items: 1. Maximum items: 6.
*   `advanced` (_string_)
    
    Advanced query expressed as a hardened subset of LogCenter Query Language (LCQL) — Lucene classic `query_string` syntax with a field-alias rewrite. Use `advanced` only for cases the typed grammar cannot express (phrase, wildcard, fuzzy, regex, cross-field OR). When present it is AND-ed with `keywords`, `filter`, `notFilter`, and `severity`.
    
    Accepted operators:
    
    *   Boolean: `AND`, `OR`, `NOT`, unary `-` (all case-sensitive; UPPERCASE required)
    *   Grouping: `( )`
    *   Field-scoped clause: `field:value` or `field:(value)`
    *   Phrase: `field:("quoted phrase")`
    *   Wildcard: `?` (single char), `*` (multi-char; trailing only — leading wildcards are rejected)
    *   Fuzzy: `~N` where `N` is 1 or 2
    *   Regex: `/pattern/` where `pattern` length is at most 64 characters
    *   Range: `[a TO b]` (inclusive), `{a TO b}` (exclusive)
    
    Accepted field aliases (any other field name is rejected with `400 Bad Request`, problem+json type `.../invalid-advanced-query`): `text`, `stackTrace`, `stackTraceUUID`, `category`, `thread`, `activityID`, `requestID`, `sessionID`, `externalID`.
    
    Note: the `stackTraceUUID` alias corresponds to the response field named `stackTraceId` (see `LogEntry.stackTraceId`). The alias name is retained for parity with LCQL as used in the LogCenter Web UI; there is no `stackTraceId` alias in the advanced grammar.
    
    Shape-of-query caps (enforced pre-dispatch; violations return `400 Bad Request`, problem+json type `.../invalid-advanced-query`):
    
    *   Regex clause length: at most 64 characters
    *   Fuzzy edit distance: at most 2
    *   Wildcards per clause: at most 2
    *   Boolean clause count across the whole string: at most 32
    *   Leading wildcards (`*foo`, `?foo`): not allowed
    
    The string is pre-parsed and validated before it is handed to the backend log store; syntax errors surface as `400 Bad Request` with problem+json type `.../invalid-advanced-query`, not as `5xx`.
    
    The concrete tenant predicate is constructed outside the LCQL parser and query expression. The service conjunctively applies the server-generated stored `tenant.id` constraint; no `advanced` or typed request clause can name, replace, broaden, negate, or remove it.
    
      
    Minimum length: 1. Maximum length: 1024. Example: `stackTrace:("NullPointerException") AND thread:pipeline-executor`.
*   `from` (_integer (int64)_, required) Start time for the query window, expressed as a Unix epoch timestamp in seconds.  
    Minimum: 1. Example: `1672527600`.
*   `to` (_integer (int64)_, required) End time for the query window (Unix epoch seconds).  
    Minimum: 1. Example: `1672531200`.

_Example_

```
{
  "keywords": "OutOfMemoryError",
  "severity": [
    "error",
    "fatal"
  ],
  "from": 1672527600,
  "to": 1672531200
}
```

### LogEntryResult

Paginated collection of log entries. Entries are returned in descending `timestamp` order (most recent first). Callers paginate with the `offset` and `limit` query parameters.

Pagination is stateless and non-snapshot: entries indexed, refreshed, or removed between requests can shift subsequent offsets. Traversing pages is not guaranteed to produce a complete, duplicate-free export of a result set.

*   `data` (_array of LogEntry_, required) Log entries for the current page.
*   `limit` (_integer (int32)_, required) Maximum records requested for this page.  
    Example: `10`.
*   `offset` (_integer (int32)_, required) The zero-based index of the first log entry in this page.  
    Default: `0`. Minimum: 0. Example: `0`.
*   `total` (_integer (int32)_, required) The total number of log entries matching the search criteria.  
    Default: `0`. Minimum: 0. Example: `10`.
*   `totalIsApproximate` (_boolean_) True when `total` is an approximation returned by the underlying search engine (typically for result sets over the exact-count threshold).  
    Default: `false`. Example: `false`.
*   `totalIsCapped` (_boolean_) True when `total` has been capped at the underlying log store's exact-count threshold and therefore is a lower bound rather than the complete match count.  
    Default: `false`. Example: `false`.

### InvalidRequestErrorResponse

Returned when a request parameter is malformed or violates a documented constraint. Covers malformed request bodies and parameters, missing required values, unknown request fields, empty typed-filter arrays, and documented bounds not covered by a more-specific error type.

Includes all fields of `ErrorResponse`.

*   `parameter` (_string_, required) The invalid parameter or request-body field that caused the error.  
    Maximum length: 100. Example: `limit`.

### InvalidTimeRangeErrorResponse

Returned when `from` is greater than or equal to `to`, when the window exceeds 1 day, or when `from` resolves to a time more than 15 days before the request.

Includes all fields of `ErrorResponse`.

*   `fromValue` (_integer (int64)_, required) The `from` value that caused the error.  
    Example: `1672534800`.
*   `toValue` (_integer (int64)_, required) The `to` value that caused the error.  
    Example: `1672531200`.

### InvalidAdvancedQueryErrorResponse

Returned when the `advanced` field fails pre-dispatch validation — syntax errors, unknown field aliases, leading wildcards, or shape-of-query cap violations (regex clause length, fuzzy edit distance, wildcards per clause, or Boolean clause count).

Includes all fields of `ErrorResponse`.

*   `reason` (_string_, required) Short machine-readable reason for the rejection.  
    Maximum length: 200. Example: `unknown-field`.
*   `token` (_string_) The offending token in the advanced string, when the rejection is attributable to a specific token (unknown field alias, oversized regex clause, disallowed leading wildcard).  
    Maximum length: 200. Example: `foo`.

### UnknownCategoryErrorResponse

Returned when the `{category}` path segment is not one of the supported values.

Includes all fields of `ErrorResponse`.

*   `category` (_string_, required) The requested category that is not supported.  
    Maximum length: 50. Example: `audit`.

### UnauthorizedErrorResponse

Returned when the request carries no access token, or the token is invalid, expired, or does not identify a caller. Callers must acquire a valid `AmOAuth2` token with the `sfcc.logs` scope before retrying.

Includes all fields of `ErrorResponse`.

### ForbiddenErrorResponse

Returned when the caller is authenticated but is not authorized to read logs for the requested organization — typically because the token is missing the `sfcc.logs` scope, or the caller's principal is not granted access to the organization's log data.

Includes all fields of `ErrorResponse`.

*   `organizationId` (_string_, required) The organization identifier the caller attempted to access.  
    Maximum length: 100. Example: `f_ecom_zzxy_prd`.

### LogEntryId

Opaque, API-owned reference to a log entry. The value is returned by collection endpoints and is used for single-entry retrieval. Consumers must treat it as an uninterpreted identifier; it does not expose an OpenSearch index, document type, or document identifier.

Type: `string`.

Minimum length: 1. Maximum length: 2048. Example: `log_01JH8X4Z6Q9V2M7C3K5R1T8Y0P`.

### LogEntry

A single application-log entry.

*   `logEntryId` (_LogEntryId_, required)
*   `timestamp` (_integer (int64)_, required) Unix epoch timestamp (milliseconds) when the entry was emitted.  
    Minimum: 0. Example: `1672531199000`.
*   `severity` (_LogSeverity_, required)
*   `category` (_LoggerCategory_)
*   `thread` (_LogThread_)
*   `message` (_string_) The log message text. Omitted when the underlying log document does not contain `message.text`.  
    Minimum length: 0. Maximum length: 65536. Example: `OutOfMemoryError while processing order 12345`.
*   `stackTrace` (_string_, nullable) Full stack trace text if the entry carries an exception; otherwise omitted.  
    Maximum length: 262144. Example: `java.lang.OutOfMemoryError: Java heap space at com.demandware.commerce.OrderMgr.processOrder(OrderMgr.java:142)`.
*   `stackTraceId` (_StackTraceId_)
*   `activityId` (_ActivityId_)
*   `requestId` (_RequestId_)
*   `sessionId` (_SessionId_)
*   `externalId` (_ExternalId_)
*   `instanceId` (_object_) Optional response metadata identifying the emitting instance. It is not a request filter, routing key, authorization input, tenant selector, or pagination control.
    
    Includes all fields of `InstanceId`.
    
*   `fields` (_object_) Additional structured fields carried on the log entry, keyed by field name. Values are strings, numbers, booleans, or arrays of these. Present only when the emitter attached structured context.
    
    _Example_
    
    ```
    {
      "orderNo": "12345",
      "customerNo": "cust-987"
    }
    ```
    

### LogEntryNotFoundErrorResponse

Returned when the supplied opaque log-entry reference does not resolve within the concrete stored `tenant.id` derived from the gateway-authorized path `organizationId`. This includes references that belong only to another tenant or documents that are no longer retained; the response does not disclose which condition applies.

Includes all fields of `ErrorResponse`.

*   `logEntryId` (_LogEntryId_, required)

### StackTraceId

Stack-trace identifier that correlates one-to-many log entries emitted by the same exception. Both forms are accepted:

*   Compact 32-character hexadecimal (as currently indexed by the log ingestion pipeline), e.g. `97f5df24266ea22022c51b5298ebaea5`.
*   Canonical RFC 4122 hyphenated UUID (8-4-4-4-12), e.g. `9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d`.

Before lookup, the service canonicalizes either representation to the compact lowercase 32-character form used in storage. Responses return the compact form written by ingestion.

Type: `string`.

Minimum length: 32. Maximum length: 36. Pattern: ^(\[0-9a-fA-F\]{8}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{12}|\[0-9a-fA-F\]{32})$. Example: `97f5df24266ea22022c51b5298ebaea5`.

### TypedFilter

Structured filter. Every key selects log entries whose named field matches any of the listed values (OR within a key). `filter` combines keys with AND; `notFilter` excludes entries that match any key. Empty arrays are rejected with `400 Bad Request`.

*   `severity` (_array of LogSeverity_)  
    Minimum items: 1. Maximum items: 6.
*   `category` (_array of LoggerCategory_)  
    Minimum items: 1. Maximum items: 100.
*   `thread` (_array of LogThread_)  
    Minimum items: 1. Maximum items: 100.
*   `activityId` (_array of ActivityId_)  
    Minimum items: 1. Maximum items: 100.
*   `requestId` (_array of RequestId_)  
    Minimum items: 1. Maximum items: 100.
*   `sessionId` (_array of SessionId_)  
    Minimum items: 1. Maximum items: 100.
*   `externalId` (_array of ExternalId_)  
    Minimum items: 1. Maximum items: 100.

### LogSeverity

Severity level assigned to the log entry.

Type: `string`.

Allowed values: `trace`, `debug`, `info`, `warn`, `error`, `fatal`. Example: `error`.

### ErrorResponse

*   `title` (_string_, required) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization  
    Maximum length: 256. Example: `You do not have enough credit`.
*   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
    Maximum length: 2048. Example: `NotEnoughMoney`.
*   `detail` (_string_, required) A human-readable explanation specific to this occurrence of the problem.  
    Example: `Your current balance is 30, but that costs 50`.
*   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
    Maximum length: 2048. Example: `/account/12345/msgs/abc`.

### LoggerCategory

Dotted class-or-package name that emitted the entry. Distinct from the coarse log `category` path segment (`application`, etc.).

Type: `string`.

Minimum length: 1. Maximum length: 512. Example: `com.demandware.commerce.OrderMgr`.

### LogThread

Name of the JVM thread that emitted the log entry.

Type: `string`.

Minimum length: 1. Maximum length: 255. Example: `http-nio-8080-exec-3`.

### ActivityId

Per-activity correlation identifier populated by the storefront and supporting services.

Type: `string`.

Minimum length: 1. Maximum length: 128. Example: `act-9f27b3e4`.

### RequestId

Per-request correlation identifier populated by the SCAPI gateway and storefront.

Type: `string`.

Minimum length: 1. Maximum length: 128. Example: `req-abc-123`.

### SessionId

Per-session correlation identifier populated by the storefront.

Type: `string`.

Minimum length: 1. Maximum length: 128. Example: `sess-42-def`.

### ExternalId

Externally-supplied correlation identifier propagated from the caller (for example, a partner's own trace id).

Type: `string`.

Minimum length: 1. Maximum length: 256. Example: `trace-xyz-789`.

### InstanceId

Instance identifier of the storefront or supporting service that emitted the entry (for example, the `f_ecom_*` instance name).

Type: `string`.

Minimum length: 1. Maximum length: 128. Example: `f_ecom_zzxy_prd`.