---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02f529bb744a3cdf4d90196e56dae661e21846f64309c8c29ff51803be09cd5c
title: Metrics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/references/generated-api-specs/metrics.md
canonical_url: https://developer.salesforce.com/docs/commerce/commerce-api/references/metrics
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2905ce603d72b9e156979c22e0fbeae17107244cf94651e0a201848fd88d8cc
products:
  - B2C Commerce
---
Metrics

# Metrics

[Download API specification](https://developer.salesforce.com/static/commercecloud/commerce-api/metrics/metrics-oas-v1-public.yaml)

## API Overview

The Metrics API provides programmatic access to time-series operational metrics for Salesforce Commerce Cloud organizations. It exposes the same metrics available in the LogCenter UI, organized by functional category, so that data can be ingested into third-party BI and monitoring tools (such as Tableau or Grafana) and into agentic-observability workflows.

This is an Admin API: it is intended for operators, SRE teams, and machine clients (BI tools, monitoring agents) acting on behalf of a customer organization, not for storefront shoppers.

> **Note:** The Metrics API is currently in a closed beta. To request access, please contact your account manager.

### Endpoints

The API exposes nine pre-aggregated metric categories, each accessible through its own typed path:

*   **`/metrics/overall`**: Overall application performance metrics
*   **`/metrics/sales`**: Sales and commerce metrics
*   **`/metrics/ecdn`**: eCDN performance and caching metrics
*   **`/metrics/third-party`**: Third-party service integration metrics
*   **`/metrics/scapi`**: SCAPI request and performance metrics
*   **`/metrics/scapi-hooks`**: SCAPI hooks execution metrics
*   **`/metrics/mrt`**: Managed Runtime metrics
*   **`/metrics/controller`**: Controller and pipeline metrics
*   **`/metrics/ocapi`**: OCAPI request and performance metrics

Each request returns a single time-series document for the requested category, organization, and time window. The returned metrics match the charts displayed on the LogCenter Metrics tab. Metrics are scoped to the exact realm and instance identified by `organizationId`. For example, `f_ecom_zzxy_stg` returns metrics for `zzxy_stg`, and environment-scoped series identifiers use the `<realm>_<env>` prefix. eCDN metrics are the exception: they are scoped to the realm across its environments because eCDN hostname metric series are not instance-addressable. See [eCDN Metrics](#ecdn-metrics).

Metric definitions and the number of returned data series can vary by category, filters, and available data. When a configured query has no matching backend target, the API returns an empty fallback series using the metric identifier for both series identifier and name. Multiple configured queries can therefore return fallback series with the same identifier.

### Key Features

*   **Time-series data retrieval** with Unix epoch time-range parameters (in seconds)
*   **Multiple metric categories** covering all aspects of Commerce Cloud performance
*   **Organization-scoped access** with proper authentication and authorization
*   **Filtering capabilities** for specific APIs, services, and OCAPI sub-categories
*   **Standardized response format** with metric metadata and time-series data

### Authentication & Authorization

This API uses standard SCAPI authentication mechanisms:

*   **OAuth 2.0** (`AmOAuth2`) with the SCAPI gateway
*   **Organization-scoped access**: callers can only retrieve metrics for organizations they are authorized to access

Required OAuth scope:

*   `sfcc.metrics`: read access to metrics

### Time-Range Constraints

All timestamps are 10-digit Unix epoch seconds. Relative time expressions, ISO 8601 timestamps, and millisecond timestamps are not supported. When omitted, `to` defaults to the current server time and `from` defaults to one hour before `to`.

Backend-enforced constraints bound every request:

*   **Ordering:** `from` must be earlier than `to`.
*   **Minimum window:** `to - from` must be at least 60 seconds.
*   **Maximum window:** `to - from` must not exceed one day (86,400 seconds).
*   **Maximum lookback:** `from` must not resolve to a time more than 30 days ago. This matches the configured retention of the underlying metrics store; older data is not retained.
*   **Clock skew:** an explicit `to` value can be up to 60 seconds ahead of the server time.

Requests that violate these constraints return `400 Bad Request`. To retrieve a period longer than one day, issue consecutive requests with windows no larger than one day and combine the results client-side. Each request must start within the rolling 30-day lookback window.

### Filters

The `third-party`, `scapi`, and `ocapi` categories accept optional filters: `thirdPartyServiceId`, `apiFamily`, `apiName`, `ocapiCategory`, and `ocapiApi`. All filters follow the same rules:

*   **Syntax:** each value must be 1 to 100 characters long. `apiFamily`, `apiName`, `ocapiCategory`, and `ocapiApi` accept only letters, digits, underscores, and hyphens. `thirdPartyServiceId` also accepts dots between labels, for example `payment.example.com`. Wildcards (`*`) and comma-separated lists aren't supported. A value with any other syntax returns `400 Bad Request` with the filter name and value in the response body.
*   **Case sensitivity:** values are matched exactly, including case.
*   **Unmatched values:** the API doesn't keep a list of valid values. A syntactically valid value that matches no data returns `200 OK` with empty series for the metrics that the filter applies to. It doesn't return `400` or `404`, so the same request works across organizations and instances that have different APIs or services.
*   **Drill-down:** setting a filter restricts the data and also switches the affected metrics to finer-grained series. For example, without filters, SCAPI metrics return one series per API family; with `apiFamily=<family>`, they return finer-grained series, such as one series per API in that family. Without filters, OCAPI metrics return one series per category; with `ocapiCategory` or `ocapiApi`, they return one series per category and resource. Without filters, third-party metrics return one series per service host; with `thirdPartyServiceId`, they return one series per configured service on that host.
*   **Unfiltered series:** some metrics ignore filters. For example, the SCAPI organization-wide average latency series always covers all API families.

### Time Series

*   **Buckets:** each data point covers one 1-minute bucket. eCDN metrics use 30-minute buckets. `timestamp` is the start of the bucket, in Unix epoch seconds.
*   **Count metrics:** counter-based counts, such as Overall, Sales, Controller, OCAPI, and third-party call and error counts, report `0` for a bucket with no new events. Their first data point is one bucket (60 seconds) after `from`, because each value is the difference between two consecutive counter readings.
*   **Other metrics:** durations, percentiles, percentages, and similar metrics start at `from` and omit buckets that have no recorded value. A series can therefore contain gaps or no data points at all.
*   **No null values:** `value` is never `null`. Buckets without a value are omitted.
*   **Latest bucket:** the most recent 1-minute bucket can be incomplete, because its data is still arriving. Its value can change on a later request.

### eCDN Metrics

eCDN metrics differ from the other categories:

*   **Realm scope:** they cover every eCDN hostname of the realm, across all of its environments, not only the instance identified by `organizationId`. Requests for `f_ecom_zzxy_stg` and `f_ecom_zzxy_prd` return the same eCDN series. Series are identified by hostname.
*   **Resolution:** data points use 30-minute buckets. Request, bandwidth, and page-view values are the bucket total divided by 30, which is the average per minute within the bucket. Unique-visitor values are the bucket's unique count divided by 30, which is not a per-minute unique count.
*   **Lag:** the most recent bucket can be missing or incomplete for up to 30 minutes.

### Rate Limits

The API limits the request rate per organization (`organizationId`) to protect the service. Limits can change, so read the current limit from the response headers instead of hardcoding a value.

Responses, except `401 Unauthorized` and `403 Forbidden`, include these headers:

*   **`X-RateLimit-Limit`:** the maximum number of requests permitted per minute.
*   **`X-RateLimit-Remaining`:** the number of requests remaining in the current rate limit window.
*   **`X-RateLimit-Reset`:** the time at which the current rate limit window resets, in Unix epoch seconds (UTC).

When the limit is exceeded, the API returns `429 Too Many Requests` with a `Retry-After` header. Wait for the number of seconds in `Retry-After` before retrying, and use exponential backoff if the retry is also rejected. To stay within the limit, spread requests over time instead of sending them in bursts. For example, retrieve categories one after another instead of all at once.

### Metrics API Requests in SCAPI Metrics

The Metrics API is a SCAPI API, so requests to it are included in the organization's SCAPI metrics under the `observability` API family. Polling the Metrics API therefore increases the SCAPI request counts it reports.

### Errors

Errors use the [RFC 7807](https://datatracker.ietf.org/doc/html/rfc7807) problem details format (`application/problem+json`).

*   **`400 Bad Request`:** an invalid `from` or `to` value, a time range that violates the [time-range constraints](#time-range-constraints), a filter with invalid syntax, an unknown query parameter, or a malformed organization ID. A valid filter value with no matching data isn't an error.
*   **`401 Unauthorized`:** missing or invalid credentials.
*   **`403 Forbidden`:** the caller isn't authorized for the organization, or the organization isn't enrolled in the Metrics API beta. The beta error includes the `organizationId`.
*   **`404 Not Found`:** the requested metrics category isn't available for the organization.
*   **`429 Too Many Requests`:** the organization exceeded its [rate limit](#rate-limits). Retry after the number of seconds in the `Retry-After` header.
*   **`503 Service Unavailable`:** metrics data is temporarily unavailable. Retry later.

### Use Cases

#### Overall application monitoring

Monitor total platform requests, sessions, and response times.

```
GET /organizations/{orgId}/metrics/overall?from=1672531200&to=1672534800
```

The fixed-timestamp requests in this section are illustrative only. Replace the timestamps with values inside the current 30-day lookback window before sending them.

#### Sales performance tracking

Track order creation and basket activity.

```
GET /organizations/{orgId}/metrics/sales?from=1672488000&to=1672531200
```

#### eCDN performance analysis

Monitor CDN performance, cache hit percentage, and bandwidth usage.

```
GET /organizations/{orgId}/metrics/ecdn?from=1672509600&to=1672531200
```

#### SCAPI performance monitoring

Monitor SCAPI request latency and response counts, optionally filtered by API family, API name, or both. Available family and name values depend on the requested organization and instance. API family names are case-sensitive literal tokens containing only letters, digits, underscores, and hyphens. The API validates this syntax but does not enforce a global API family allowlist. A valid family with no matching data returns `200 OK` with empty filter-dependent series. The organization-wide overall latency series can still contain data.

```
GET /organizations/{orgId}/metrics/scapi?from=1672527600&to=1672531200&apiFamily=<available-api-family>&apiName=<available-api-name>
```

#### Third-party service monitoring

Track third-party service call performance and error rates, optionally filtered to a single named service.

Third-party metrics cover outbound calls that the site's custom code makes to the services it configures, during storefront requests, grouped by service host. Calls that the platform makes to Salesforce-internal services are excluded, except `sfcc-cimulate-search`. Calls made from jobs aren't included.

```
GET /organizations/{orgId}/metrics/third-party?from=1672488000&to=1672531200&thirdPartyServiceId=payment.example.com
```

#### SCAPI Hooks performance monitoring

Track SCAPI hook execution time and error rates.

```
GET /organizations/{orgId}/metrics/scapi-hooks?from=1672527600&to=1672531200
```

#### Managed Runtime monitoring

Monitor MRT request volume, cache hits, error rates, and SSR invocations.

```
GET /organizations/{orgId}/metrics/mrt?from=1672488000&to=1672531200
```

#### Controller performance monitoring

Track pipeline invocation volume, processing duration, and errors.

```
GET /organizations/{orgId}/metrics/controller?from=1672527600&to=1672531200
```

#### OCAPI performance monitoring

Monitor OCAPI metrics, optionally filtered by OCAPI category, OCAPI resource, or both.

```
GET /organizations/{orgId}/metrics/ocapi?from=1672527600&to=1672531200&ocapiCategory=shop&ocapiApi=baskets
```

### Metric Catalogue

Each category returns all of its metrics in a single response. `metricId` values are stable identifiers. The `unit` column shows the value of the `unit` field; an empty value means the API doesn't report a unit. Unless noted, each data point covers a 1-minute bucket.

#### Overall Application (`/metrics/overall`)

| `metricId` | Title | Unit | Value per bucket |
| --- | --- | --- | --- |
| `totalCalls` | Total Platform Requests |  | Number of platform requests |
| `requests` | Storefront Requests |  | Number of storefront requests, excluding remote includes and OCAPI requests |
| `sessions` | Sessions |  | Number of sessions (Storefront, OCAPI, Business Manager, and job sessions) |
| `responseTime` | Response Time | `s` | Average response time |
| `responseTimeP95` | Response Time (P95) | `s` | 95th percentile response time, averaged across application servers |
| `emailsSent` | Emails Sent |  | Number of emails sent |
| `systemWorkload` | System Workload | `%` | Realm resource utilization |

#### Sales (`/metrics/sales`)

| `metricId` | Title | Unit | Value per bucket |
| --- | --- | --- | --- |
| `orders` | Orders |  | Number of orders, as three series: placed, failed, and cancelled |
| `basketCreations` | Basket Creations |  | Number of baskets created |
| `basketUpdates` | Basket Updates |  | Number of basket updates (products added or removed) |

#### eCDN (`/metrics/ecdn`, 30-minute buckets)

| `metricId` | Title | Unit | Value per bucket |
| --- | --- | --- | --- |
| `successAndError` | Success and Errors |  | Average requests per minute, as two series per hostname: 2xx, and 4xx/5xx |
| `cacheHits` | Cache Hit Percentage | `%` | Percentage of requests served from the cache (0-100) |
| `totalRequests` | Total Requests |  | Average requests per minute |
| `totalBandwidth` | Total Bandwidth | `bytes` | Average bytes served per minute |
| `totalPageviews` | Total Page Views |  | Average page views per minute |
| `totalUniques` | Unique Visitors |  | Unique visitors in the bucket, divided by 30 |

#### Third-Party Services (`/metrics/third-party`)

| `metricId` | Title | Unit | Value per bucket |
| --- | --- | --- | --- |
| `callsCount` | Number of Calls |  | Number of calls from the site's custom code to the service during storefront requests |
| `callsP95` | Call Duration p95 | `s` | 95th percentile call duration |
| `remoteExceptions` | Total Remote Exceptions |  | Number of exceptions, per error type |

#### SCAPI (`/metrics/scapi`)

| `metricId` | Title | Unit | Value per bucket |
| --- | --- | --- | --- |
| `requestLatency` | Request Latency | `s` | Average latency: one organization-wide series, plus one series per API family (or finer, when filtered) |
| `p95Latency` | Request Latency (P95) | `s` | Average of the reported 95th percentile latencies |
| `responseCount` | Response Count |  | Number of responses, per API family (or finer, when filtered), plus one series per HTTP status class (2xx, 3xx, 4xx, 5xx) |
| `errors4xx` | Total 4xx Errors |  | Number of 4xx responses |
| `errors5xx` | Total 5xx Errors |  | Number of 5xx responses |
| `cacheHitRate` | Cache Hit Statistics |  | Number of cache hits, misses, and partial hits, as separate series |

SCAPI latency is measured from the SCAPI zone in Cloudflare.

#### SCAPI Hooks (`/metrics/scapi-hooks`)

| `metricId` | Title | Unit | Value per bucket |
| --- | --- | --- | --- |
| `hookExecutionTimes` | Hook Execution Times | `ms` | Average hook execution time, as two series: Shop API hooks and Data API hooks |
| `hookErrors` | Hook Errors |  | Hook errors per second, averaged over one minute |

#### Managed Runtime (`/metrics/mrt`)

| `metricId` | Title | Unit | Value per bucket |
| --- | --- | --- | --- |
| `requestCount` | Request Count |  | Number of requests, including cached, static asset, proxied, and SSR requests |
| `cacheHitRate` | Cache Hits |  | Number of requests served from cache |
| `errorRate` | Error Rate | `%` | Percentage (0-100) of requests that return a given error status, as one series per status code: 401, 403, 404, 502, 503, and 504 |
| `lambdaInvocations` | SSR Invocations |  | Number of SSR invocations |
| `requestTime` | Request Time | `s` | SSR request duration, as three series: p99, p95, and p50 |

`errorRate` values are percentages on a 0-100 scale: `0.5` means 0.5% of requests. Each series covers one status code in one Managed Runtime environment, for example `zzxy.502ErrorRate.project-1.environment-1`. Other error status codes aren't counted, so the series don't add up to the environment's total 4xx or 5xx rate. Environments without per-status-code error metrics return no `errorRate` data.

#### Controller (`/metrics/controller`)

| `metricId` | Title | Unit | Value per bucket |
| --- | --- | --- | --- |
| `totalCalls` | Total Calls |  | Number of pipeline executions |
| `callsMean` | Average Duration | `s` | Average pipeline execution time |
| `totalErrors` | Total Errors |  | Number of pipeline errors |

#### OCAPI (`/metrics/ocapi`)

| `metricId` | Title | Unit | Value per bucket |
| --- | --- | --- | --- |
| `totalCalls` | Total Calls |  | Number of OCAPI calls |
| `callsMean` | Average Duration | `s` | Average OCAPI call duration |
| `totalErrors` | Total Errors |  | Number of OCAPI errors (4xx or 5xx) |
| `errors4xx` | Total 4xx Errors |  | Number of OCAPI 4xx errors |
| `errors5xx` | Total 5xx Errors |  | Number of OCAPI 5xx errors |

**Version:** 1.1.0

## Servers

*   `https://{shortCode}.api.commercecloud.salesforce.com/observability/metrics/v1`
    *   `shortCode (default shortCode) Tenant-specific short code`

## Security

*   `AmOAuth2` (oauth2) AccountManager OAuth 2.0 bearer token Authentication.
    *   OAuth flow clientCredentials (tokenUrl: https://account.demandware.com/dwsso/oauth2/access\_token)
    *   Scope sfcc.metrics: metrics READONLY

## Operations

### GET Get Overall Application metrics

`GET /organizations/{organizationId}/metrics/overall`

Operation ID: `getOverallMetrics`. Tags: Overall Application. Security: AmOAuth2 (sfcc.metrics).

Retrieve time series data for all overall application performance metrics including total platform requests, storefront requests, sessions, average and P95 response time, emails sent, and system workload.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `from` (query, integer (int64))
    
    Start time for the query window, expressed as a Unix epoch timestamp in seconds.
    
    If not specified, defaults to one hour before `to`.
    
    Constraints:
    
    *   `from` must not resolve to a time more than 30 days before the request (matches the configured retention of the underlying metrics store).
    *   `to` minus `from` must not exceed 1 day.
    
    Requests violating either constraint return `400 Bad Request`.
    
      
    Minimum: 1. Example: `1672531200`.
*   `to` (query, integer (int64))
    
    End time for the query window, expressed as a Unix epoch timestamp in seconds.
    
    If not specified, defaults to the current time (now).
    
    Constraints:
    
    *   `to` minus `from` must not exceed 1 day.
    *   `from` must not resolve to a time more than 30 days before the request.
    
    Requests violating either constraint return `400 Bad Request`.
    
      
    Minimum: 1. Example: `1672534800`.

#### Responses

*   **200** Successfully retrieved overall application metrics for the requested time window
    
    Media type: `application/json`. Schema: `MetricsDataResponse`.
    
    _Example: OverallMetricsResponseExample_ Overall Application metric response
    
    An illustrative response containing every visible Overall Application metric. Series names and datapoint values vary by organization and available data. Each data point covers one 1-minute bucket, where `timestamp` is the start of the bucket and `value` is the metric value for that bucket. See Time Series in the API overview.
    
    ```
    {
      "data": [
        {
          "metricId": "totalCalls",
          "title": "Total Platform Requests",
          "description": "Number of platform requests per minute.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy_prd Calls per Minute",
              "name": "zzxy_prd Calls per Minute",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 1250.5
                }
              ]
            }
          ]
        },
        {
          "metricId": "requests",
          "title": "Storefront Requests",
          "description": "Number of storefront requests per minute, across all sites. Excludes remote includes and OCAPI requests.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy_prd Requests",
              "name": "zzxy_prd Requests",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 980
                }
              ]
            }
          ]
        },
        {
          "metricId": "sessions",
          "title": "Sessions",
          "description": "Number of active sessions per minute, across all sites. Includes Storefront, OCAPI, Business Manager, and job sessions.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy_prd Sessions",
              "name": "zzxy_prd Sessions",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 420
                }
              ]
            }
          ]
        },
        {
          "metricId": "responseTime",
          "title": "Response Time",
          "description": "Average response time of all requests, in seconds.",
          "unit": "s",
          "dataSeries": [
            {
              "id": "zzxy_prd Average Response Time",
              "name": "zzxy_prd Average Response Time",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 0.12
                }
              ]
            }
          ]
        },
        {
          "metricId": "responseTimeP95",
          "title": "Response Time (P95)",
          "description": "95th percentile response time of all requests, in seconds, averaged across application servers.",
          "unit": "s",
          "dataSeries": [
            {
              "id": "zzxy_prd P95 Response Time",
              "name": "zzxy_prd P95 Response Time",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 0.45
                }
              ]
            }
          ]
        },
        {
          "metricId": "emailsSent",
          "title": "Emails Sent",
          "description": "Number of emails sent per minute.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy_prd SuccessCount",
              "name": "zzxy_prd SuccessCount",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 15
                }
              ]
            }
          ]
        },
        {
          "metricId": "systemWorkload",
          "title": "System Workload",
          "description": "Percentage of realm resource utilization (0-100).",
          "unit": "%",
          "dataSeries": [
            {
              "id": "zzxy_prd System Workload",
              "name": "zzxy_prd System Workload",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 37.5
                }
              ]
            }
          ]
        }
      ]
    }
    ```
    
*   **400** Bad request - invalid time parameters
    
    Media type: `application/problem+json`. Schema: `InvalidTimeParameterErrorResponse | InvalidTimeRangeErrorResponse`.
    
    One of: `InvalidTimeParameterErrorResponse`, `InvalidTimeRangeErrorResponse`.
    
    _Example: InvalidTimeParameterExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/bad-request",
      "title": "Bad Request",
      "detail": "Invalid time parameter 'from'. Must be a Unix epoch timestamp in seconds (e.g., 1672531200).",
      "parameter": "from"
    }
    ```
    
    _Example: InvalidTimeRangeExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/bad-request",
      "title": "Bad Request",
      "detail": "Invalid time range: 'from' (1672534800) and 'to' (1672531200) — 'from' must be earlier than 'to'",
      "fromValue": 1672534800,
      "toValue": 1672531200
    }
    ```
    
    _Example: InvalidTimeParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-time-parameter",
      "detail": "Invalid time parameter 'from'. Must be a Unix epoch timestamp in seconds (e.g., 1672531200).",
      "title": "Invalid Time Parameter"
    }
    ```
    
    _Example: InvalidTimeRangeErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-time-range",
      "detail": "Invalid time range: 'from' (1672534800) and 'to' (1672531200) — 'from' must be earlier than 'to'",
      "title": "Invalid Time Range"
    }
    ```
    
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **403** Forbidden. Your access token is valid, but you don’t have the required permissions to access the resource.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: ForbiddenExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "title": "Forbidden",
      "detail": "Access to requested resource forbidden"
    }
    ```
    
*   **404** Metrics category not available for the organization
    
    Media type: `application/problem+json`. Schema: `CategoryNotFoundErrorResponse`.
    
    _Example: CategoryNotFoundExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/not-found",
      "title": "Not Found",
      "detail": "Metrics category 'unknown-category' not found or not available for organization 'f_ecom_zzxy_prd'.",
      "category": "unknown-category",
      "organizationId": "f_ecom_zzxy_prd"
    }
    ```
    
    _Example: CategoryNotFoundErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/category-not-found",
      "detail": "Metrics category 'unknown-category' not found or not available for organization 'f_ecom_zzxy_prd'.",
      "title": "Category Not Found"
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
    
*   **503** Metrics data temporarily unavailable
    
    Media type: `application/problem+json`. Schema: `MetricsNotAvailableErrorResponse`.
    
    _Example: MetricsUnavailableExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/service-unavailable",
      "title": "Service Unavailable",
      "detail": "Metrics data is temporarily unavailable for organization 'f_ecom_zzxy_prd'. Please try again later.",
      "organizationId": "f_ecom_zzxy_prd"
    }
    ```
    
    _Example: MetricsNotAvailableErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/metrics-not-available",
      "detail": "Metrics data is temporarily unavailable for organization 'f_ecom_zzxy_prd'. Please try again later.",
      "title": "Metrics Not Available"
    }
    ```
    

### GET Get Sales metrics

`GET /organizations/{organizationId}/metrics/sales`

Operation ID: `getSalesMetrics`. Tags: Sales. Security: AmOAuth2 (sfcc.metrics).

Retrieve time series data for all sales metrics including orders, basket creations, and basket updates.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `from` (query, integer (int64))
    
    Start time for the query window, expressed as a Unix epoch timestamp in seconds.
    
    If not specified, defaults to one hour before `to`.
    
    Constraints:
    
    *   `from` must not resolve to a time more than 30 days before the request (matches the configured retention of the underlying metrics store).
    *   `to` minus `from` must not exceed 1 day.
    
    Requests violating either constraint return `400 Bad Request`.
    
      
    Minimum: 1. Example: `1672531200`.
*   `to` (query, integer (int64))
    
    End time for the query window, expressed as a Unix epoch timestamp in seconds.
    
    If not specified, defaults to the current time (now).
    
    Constraints:
    
    *   `to` minus `from` must not exceed 1 day.
    *   `from` must not resolve to a time more than 30 days before the request.
    
    Requests violating either constraint return `400 Bad Request`.
    
      
    Minimum: 1. Example: `1672534800`.

#### Responses

*   **200** Successfully retrieved sales metrics for the requested time window
    
    Media type: `application/json`. Schema: `MetricsDataResponse`.
    
    _Example: SalesMetricsResponseExample_ Sales metric response
    
    An illustrative response containing every visible Sales metric. Series names and datapoint values vary by organization and available data. Each data point covers one 1-minute bucket, where `timestamp` is the start of the bucket and `value` is the metric value for that bucket. See Time Series in the API overview.
    
    ```
    {
      "data": [
        {
          "metricId": "orders",
          "title": "Orders",
          "description": "Number of orders placed, failed, and cancelled per minute, across all sites.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy_prd Placed",
              "name": "zzxy_prd Placed",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 12
                }
              ]
            },
            {
              "id": "zzxy_prd Failed",
              "name": "zzxy_prd Failed",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 1
                }
              ]
            },
            {
              "id": "zzxy_prd Cancelled",
              "name": "zzxy_prd Cancelled",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 0
                }
              ]
            }
          ]
        },
        {
          "metricId": "basketCreations",
          "title": "Basket Creations",
          "description": "Number of baskets created per minute, across all sites.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy_prd Basket Creations",
              "name": "zzxy_prd Basket Creations",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 40
                }
              ]
            }
          ]
        },
        {
          "metricId": "basketUpdates",
          "title": "Basket Updates",
          "description": "Number of basket updates (products added or removed) per minute, across all sites.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy_prd Basket Updates",
              "name": "zzxy_prd Basket Updates",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 75
                }
              ]
            }
          ]
        }
      ]
    }
    ```
    
*   **400** Bad request - invalid time parameters
    
    Media type: `application/problem+json`. Schema: `InvalidTimeParameterErrorResponse | InvalidTimeRangeErrorResponse`.
    
    One of: `InvalidTimeParameterErrorResponse`, `InvalidTimeRangeErrorResponse`.
    
    _Example InvalidTimeParameterExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeRangeExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeParameterErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeRangeErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **403** Forbidden. Your access token is valid, but you don’t have the required permissions to access the resource.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: ForbiddenExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "title": "Forbidden",
      "detail": "Access to requested resource forbidden"
    }
    ```
    
*   **404** Metrics category not available for the organization
    
    Media type: `application/problem+json`. Schema: `CategoryNotFoundErrorResponse`.
    
    _Example CategoryNotFoundExample: same as GET /organizations/{organizationId}/metrics/overall 404 response._
    
    _Example CategoryNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 404 response._
    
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
    
*   **503** Metrics data temporarily unavailable
    
    Media type: `application/problem+json`. Schema: `MetricsNotAvailableErrorResponse`.
    
    _Example MetricsUnavailableExample: same as GET /organizations/{organizationId}/metrics/overall 503 response._
    
    _Example MetricsNotAvailableErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 503 response._
    

### GET Get eCDN metrics

`GET /organizations/{organizationId}/metrics/ecdn`

Operation ID: `getEcdnMetrics`. Tags: eCDN. Security: AmOAuth2 (sfcc.metrics).

Retrieve time series data for all eCDN metrics including success and errors, cache hit percentage, total requests, total bandwidth, total pageviews, and unique visitors.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `from` (query, integer (int64))
    
    Start time for the query window, expressed as a Unix epoch timestamp in seconds.
    
    If not specified, defaults to one hour before `to`.
    
    Constraints:
    
    *   `from` must not resolve to a time more than 30 days before the request (matches the configured retention of the underlying metrics store).
    *   `to` minus `from` must not exceed 1 day.
    
    Requests violating either constraint return `400 Bad Request`.
    
      
    Minimum: 1. Example: `1672531200`.
*   `to` (query, integer (int64))
    
    End time for the query window, expressed as a Unix epoch timestamp in seconds.
    
    If not specified, defaults to the current time (now).
    
    Constraints:
    
    *   `to` minus `from` must not exceed 1 day.
    *   `from` must not resolve to a time more than 30 days before the request.
    
    Requests violating either constraint return `400 Bad Request`.
    
      
    Minimum: 1. Example: `1672534800`.

#### Responses

*   **200** Successfully retrieved eCDN metrics for the requested time window
    
    Media type: `application/json`. Schema: `MetricsDataResponse`.
    
    _Example: EcdnMetricsResponseExample_ eCDN metric response
    
    An illustrative response containing every visible eCDN metric. Series names and datapoint values vary by organization and available data. Each data point covers one 30-minute bucket, where `timestamp` is the start of the bucket and `value` is the metric value for that bucket. See Time Series in the API overview.
    
    ```
    {
      "data": [
        {
          "metricId": "successAndError",
          "title": "Success and Errors",
          "description": "Average number of successful (HTTP 2xx) and failed (HTTP 4xx or 5xx) requests per minute in each 30-minute bucket (the bucket total divided by 30).",
          "unit": "",
          "dataSeries": [
            {
              "id": "2xx site-1.store.example",
              "name": "2xx site-1.store.example",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 1000
                }
              ]
            },
            {
              "id": "4xx/5xx site-1.store.example",
              "name": "4xx/5xx site-1.store.example",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 5
                }
              ]
            }
          ]
        },
        {
          "metricId": "cacheHits",
          "title": "Cache Hit Percentage",
          "description": "Percentage of requests served from the cache (0-100).",
          "unit": "%",
          "dataSeries": [
            {
              "id": "site-1.store.example",
              "name": "site-1.store.example",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 95
                }
              ]
            }
          ]
        },
        {
          "metricId": "totalRequests",
          "title": "Total Requests",
          "description": "Average number of requests per minute in each 30-minute bucket (the bucket total divided by 30).",
          "unit": "",
          "dataSeries": [
            {
              "id": "site-1.store.example",
              "name": "site-1.store.example",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 1005
                }
              ]
            }
          ]
        },
        {
          "metricId": "totalBandwidth",
          "title": "Total Bandwidth",
          "description": "Average number of bytes served per minute in each 30-minute bucket (the bucket total divided by 30).",
          "unit": "bytes",
          "dataSeries": [
            {
              "id": "site-1.store.example",
              "name": "site-1.store.example",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 2500000
                }
              ]
            }
          ]
        },
        {
          "metricId": "totalPageviews",
          "title": "Total Page Views",
          "description": "Average number of page views per minute in each 30-minute bucket (the bucket total divided by 30).",
          "unit": "",
          "dataSeries": [
            {
              "id": "site-1.store.example",
              "name": "site-1.store.example",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 800
                }
              ]
            }
          ]
        },
        {
          "metricId": "totalUniques",
          "title": "Unique Visitors",
          "description": "Number of unique visitors in each 30-minute bucket, divided by 30. This is not a per-minute unique count.",
          "unit": "",
          "dataSeries": [
            {
              "id": "site-1.store.example",
              "name": "site-1.store.example",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 600
                }
              ]
            }
          ]
        }
      ]
    }
    ```
    
*   **400** Bad request - invalid time parameters
    
    Media type: `application/problem+json`. Schema: `InvalidTimeParameterErrorResponse | InvalidTimeRangeErrorResponse`.
    
    One of: `InvalidTimeParameterErrorResponse`, `InvalidTimeRangeErrorResponse`.
    
    _Example InvalidTimeParameterExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeRangeExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeParameterErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeRangeErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **403** Forbidden. Your access token is valid, but you don’t have the required permissions to access the resource.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: ForbiddenExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "title": "Forbidden",
      "detail": "Access to requested resource forbidden"
    }
    ```
    
*   **404** Metrics category not available for the organization
    
    Media type: `application/problem+json`. Schema: `CategoryNotFoundErrorResponse`.
    
    _Example CategoryNotFoundExample: same as GET /organizations/{organizationId}/metrics/overall 404 response._
    
    _Example CategoryNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 404 response._
    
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
    
*   **503** Metrics data temporarily unavailable
    
    Media type: `application/problem+json`. Schema: `MetricsNotAvailableErrorResponse`.
    
    _Example MetricsUnavailableExample: same as GET /organizations/{organizationId}/metrics/overall 503 response._
    
    _Example MetricsNotAvailableErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 503 response._
    

### GET Get Third Party Service metrics

`GET /organizations/{organizationId}/metrics/third-party`

Operation ID: `getThirdPartyMetrics`. Tags: Third Party Services. Security: AmOAuth2 (sfcc.metrics).

Retrieve time series data for all third party service metrics including call counts, call duration percentiles, and remote exceptions.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `from` (query, integer (int64))
    
    Start time for the query window, expressed as a Unix epoch timestamp in seconds.
    
    If not specified, defaults to one hour before `to`.
    
    Constraints:
    
    *   `from` must not resolve to a time more than 30 days before the request (matches the configured retention of the underlying metrics store).
    *   `to` minus `from` must not exceed 1 day.
    
    Requests violating either constraint return `400 Bad Request`.
    
      
    Minimum: 1. Example: `1672531200`.
*   `to` (query, integer (int64))
    
    End time for the query window, expressed as a Unix epoch timestamp in seconds.
    
    If not specified, defaults to the current time (now).
    
    Constraints:
    
    *   `to` minus `from` must not exceed 1 day.
    *   `from` must not resolve to a time more than 30 days before the request.
    
    Requests violating either constraint return `400 Bad Request`.
    
      
    Minimum: 1. Example: `1672534800`.
*   `thirdPartyServiceId` (query, ThirdPartyServiceId)
    
    Filter by a specific third party service identifier (typically a hostname, e.g. `payment.example.com`). The list of services is customer-configured; omit this parameter to get one data series per third party service host.
    
    The value is case-sensitive, must be 1 to 100 characters long, and must consist of one or more labels of letters, digits, underscores, and hyphens, separated by single dots. Wildcards and comma-separated lists aren't supported. Values with any other syntax return `400 Bad Request`. A syntactically valid identifier with no matching data returns `200 OK` with empty series. When this parameter is set, metrics return one series per configured service on the matching host instead of one series per host.
    

#### Responses

*   **200** Successfully retrieved third party service metrics for the requested time window
    
    Media type: `application/json`. Schema: `MetricsDataResponse`.
    
    _Example: ThirdPartyMetricsResponseExample_ Third-party metric response
    
    An illustrative response containing every visible third-party service metric. Series names and datapoint values vary by organization, configured services, and available data. Each data point covers one 1-minute bucket, where `timestamp` is the start of the bucket and `value` is the metric value for that bucket. See Time Series in the API overview.
    
    ```
    {
      "data": [
        {
          "metricId": "callsCount",
          "title": "Number of Calls",
          "description": "Number of calls per minute from the site's custom code to third-party services during storefront requests.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy_prd.payment.example.com",
              "name": "zzxy_prd.payment.example.com",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 24
                }
              ]
            }
          ]
        },
        {
          "metricId": "callsP95",
          "title": "Call Duration p95",
          "description": "95th percentile duration of calls from the site's custom code to third-party services during storefront requests, in seconds.",
          "unit": "s",
          "dataSeries": [
            {
              "id": "zzxy_prd.payment.example.com",
              "name": "zzxy_prd.payment.example.com",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 0.25
                }
              ]
            }
          ]
        },
        {
          "metricId": "remoteExceptions",
          "title": "Total Remote Exceptions",
          "description": "Number of exceptions per minute, per error type, from calls by the site's custom code to third-party services during storefront requests.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy_prd.payment.example.com.timeout",
              "name": "zzxy_prd.payment.example.com.timeout",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 1
                }
              ]
            }
          ]
        }
      ]
    }
    ```
    
*   **400** Bad request - invalid time parameters or third party service filter syntax
    
    Media type: `application/problem+json`. Schema: `InvalidTimeParameterErrorResponse | InvalidTimeRangeErrorResponse | InvalidApiFilterErrorResponse`.
    
    One of: `InvalidTimeParameterErrorResponse`, `InvalidTimeRangeErrorResponse`, `InvalidApiFilterErrorResponse`.
    
    _Example InvalidTimeParameterExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeRangeExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeParameterErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeRangeErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example: InvalidThirdPartyServiceIdExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/bad-request",
      "title": "Bad Request",
      "detail": "Invalid syntax for filter 'thirdPartyServiceId'. It must contain only letters, digits, dots, underscores, or hyphens and be 1 to 100 characters long.",
      "filterName": "thirdPartyServiceId",
      "filterValue": "*.example.com"
    }
    ```
    
    _Example: InvalidApiFilterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-api-filter",
      "detail": "Invalid syntax for filter 'apiFamily'.",
      "title": "Invalid Api Filter"
    }
    ```
    
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **403** Forbidden. Your access token is valid, but you don’t have the required permissions to access the resource.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: ForbiddenExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "title": "Forbidden",
      "detail": "Access to requested resource forbidden"
    }
    ```
    
*   **404** Metrics category not available for the organization
    
    Media type: `application/problem+json`. Schema: `CategoryNotFoundErrorResponse`.
    
    _Example CategoryNotFoundExample: same as GET /organizations/{organizationId}/metrics/overall 404 response._
    
    _Example CategoryNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 404 response._
    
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
    
*   **503** Metrics data temporarily unavailable
    
    Media type: `application/problem+json`. Schema: `MetricsNotAvailableErrorResponse`.
    
    _Example MetricsUnavailableExample: same as GET /organizations/{organizationId}/metrics/overall 503 response._
    
    _Example MetricsNotAvailableErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 503 response._
    

### GET Get SCAPI metrics

`GET /organizations/{organizationId}/metrics/scapi`

Operation ID: `getScapiMetrics`. Tags: SCAPI. Security: AmOAuth2 (sfcc.metrics).

Retrieve time series data for all SCAPI metrics including average and P95 request latency, response counts, 4xx and 5xx error totals, and cache hit statistics.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `from` (query, integer (int64))
    
    Start time for the query window, expressed as a Unix epoch timestamp in seconds.
    
    If not specified, defaults to one hour before `to`.
    
    Constraints:
    
    *   `from` must not resolve to a time more than 30 days before the request (matches the configured retention of the underlying metrics store).
    *   `to` minus `from` must not exceed 1 day.
    
    Requests violating either constraint return `400 Bad Request`.
    
      
    Minimum: 1. Example: `1672531200`.
*   `to` (query, integer (int64))
    
    End time for the query window, expressed as a Unix epoch timestamp in seconds.
    
    If not specified, defaults to the current time (now).
    
    Constraints:
    
    *   `to` minus `from` must not exceed 1 day.
    *   `from` must not resolve to a time more than 30 days before the request.
    
    Requests violating either constraint return `400 Bad Request`.
    
      
    Minimum: 1. Example: `1672534800`.
*   `apiFamily` (query, string) Filter by a case-sensitive SCAPI family name. The value must be 1 to 100 characters long and contain only letters, digits, underscores, and hyphens. Wildcards and comma-separated lists aren't supported. Values with any other syntax return `400 Bad Request`. Family names vary by organization and instance; a syntactically valid family with no matching data returns `200 OK` with empty filter-dependent series. The organization-wide overall latency series can still contain data. When this parameter is set, filter-dependent metrics return finer-grained series, such as one series per API in the family, instead of one series per family. Omit this parameter to include all available families.  
    Minimum length: 1. Maximum length: 100. Pattern: ^\[A-Za-z0-9\_-\]+$. Example: `Example_Family-1`.
*   `apiName` (query, string) Filter by a case-sensitive SCAPI name, such as `products`. The value must be 1 to 100 characters long and contain only letters, digits, underscores, and hyphens. Wildcards and comma-separated lists aren't supported. Values with any other syntax return `400 Bad Request`. API names vary by organization and instance; a syntactically valid name with no matching data returns `200 OK` with empty filter-dependent series. The organization-wide overall latency series can still contain data. When this parameter is set, filter-dependent metrics return finer-grained series for the matching API instead of one series per family. Combine it with `apiFamily` to restrict the name to one family. Omit this parameter to include all available names.  
    Minimum length: 1. Maximum length: 100. Pattern: ^\[A-Za-z0-9\_-\]+$. Example: `products`.

#### Responses

*   **200** Successfully retrieved SCAPI metrics for the requested time window
    
    Media type: `application/json`. Schema: `MetricsDataResponse`.
    
    _Example: ScapiMetricsResponseExample_ SCAPI metric response
    
    An illustrative response containing every visible SCAPI metric. Series names and datapoint values vary by organization, filters, and available data. Each data point covers one 1-minute bucket, where `timestamp` is the start of the bucket and `value` is the metric value for that bucket. See Time Series in the API overview.
    
    ```
    {
      "data": [
        {
          "metricId": "requestLatency",
          "title": "Request Latency",
          "description": "Average latency of SCAPI requests, in seconds, measured from the SCAPI zone in Cloudflare.",
          "unit": "s",
          "dataSeries": [
            {
              "id": "zzxy_prd Average overall latency",
              "name": "zzxy_prd Average overall latency",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 0.08
                }
              ]
            },
            {
              "id": "zzxy_prd.ExampleFamily",
              "name": "zzxy_prd.ExampleFamily",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 0.1
                }
              ]
            }
          ]
        },
        {
          "metricId": "p95Latency",
          "title": "Request Latency (P95)",
          "description": "Average of the reported 95th percentile latencies of SCAPI requests, in seconds, measured from the SCAPI zone in Cloudflare.",
          "unit": "s",
          "dataSeries": [
            {
              "id": "zzxy_prd.ExampleFamily",
              "name": "zzxy_prd.ExampleFamily",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 0.25
                }
              ]
            }
          ]
        },
        {
          "metricId": "responseCount",
          "title": "Response Count",
          "description": "Number of SCAPI responses per minute.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy_prd.ExampleFamily",
              "name": "zzxy_prd.ExampleFamily",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 100
                }
              ]
            },
            {
              "id": "zzxy_prd 2xx",
              "name": "zzxy_prd 2xx",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 95
                }
              ]
            },
            {
              "id": "zzxy_prd 3xx",
              "name": "zzxy_prd 3xx",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 2
                }
              ]
            },
            {
              "id": "zzxy_prd 4xx",
              "name": "zzxy_prd 4xx",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 2
                }
              ]
            },
            {
              "id": "zzxy_prd 5xx",
              "name": "zzxy_prd 5xx",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 1
                }
              ]
            }
          ]
        },
        {
          "metricId": "errors4xx",
          "title": "Total 4xx Errors",
          "description": "Number of SCAPI 4xx responses per minute.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy_prd.ExampleFamily",
              "name": "zzxy_prd.ExampleFamily",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 2
                }
              ]
            }
          ]
        },
        {
          "metricId": "errors5xx",
          "title": "Total 5xx Errors",
          "description": "Number of SCAPI 5xx responses per minute.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy_prd.ExampleFamily",
              "name": "zzxy_prd.ExampleFamily",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 1
                }
              ]
            }
          ]
        },
        {
          "metricId": "cacheHitRate",
          "title": "Cache Hit Statistics",
          "description": "Number of SCAPI cache hits, misses, and partial hits per minute.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy_prd.ExampleFamily HIT",
              "name": "zzxy_prd.ExampleFamily HIT",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 70
                }
              ]
            },
            {
              "id": "zzxy_prd.ExampleFamily MISS",
              "name": "zzxy_prd.ExampleFamily MISS",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 25
                }
              ]
            },
            {
              "id": "zzxy_prd.ExampleFamily PARTIAL",
              "name": "zzxy_prd.ExampleFamily PARTIAL",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 5
                }
              ]
            }
          ]
        }
      ]
    }
    ```
    
*   **400** Bad request - invalid time parameters or SCAPI filter syntax
    
    Media type: `application/problem+json`. Schema: `InvalidTimeParameterErrorResponse | InvalidTimeRangeErrorResponse | InvalidApiFilterErrorResponse`.
    
    One of: `InvalidTimeParameterErrorResponse`, `InvalidTimeRangeErrorResponse`, `InvalidApiFilterErrorResponse`.
    
    _Example InvalidTimeParameterExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeRangeExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeParameterErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeRangeErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example: InvalidApiFamilyExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/bad-request",
      "title": "Bad Request",
      "detail": "Invalid syntax for filter 'apiFamily'. It must contain only letters, digits, underscores, or hyphens and be 1 to 100 characters long.",
      "filterName": "apiFamily",
      "filterValue": "family*"
    }
    ```
    
    _Example: InvalidApiNameExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/bad-request",
      "title": "Bad Request",
      "detail": "Invalid syntax for filter 'apiName'. It must contain only letters, digits, underscores, or hyphens and be 1 to 100 characters long.",
      "filterName": "apiName",
      "filterValue": "products,orders"
    }
    ```
    
    _Example: InvalidApiFilterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-api-filter",
      "detail": "Invalid syntax for filter 'apiFamily'.",
      "title": "Invalid Api Filter"
    }
    ```
    
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **403** Forbidden. Your access token is valid, but you don’t have the required permissions to access the resource.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: ForbiddenExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "title": "Forbidden",
      "detail": "Access to requested resource forbidden"
    }
    ```
    
*   **404** Metrics category not available for the organization
    
    Media type: `application/problem+json`. Schema: `CategoryNotFoundErrorResponse`.
    
    _Example CategoryNotFoundExample: same as GET /organizations/{organizationId}/metrics/overall 404 response._
    
    _Example CategoryNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 404 response._
    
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
    
*   **503** Metrics data temporarily unavailable
    
    Media type: `application/problem+json`. Schema: `MetricsNotAvailableErrorResponse`.
    
    _Example MetricsUnavailableExample: same as GET /organizations/{organizationId}/metrics/overall 503 response._
    
    _Example MetricsNotAvailableErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 503 response._
    

### GET Get SCAPI Hooks metrics

`GET /organizations/{organizationId}/metrics/scapi-hooks`

Operation ID: `getScapiHooksMetrics`. Tags: SCAPI Hooks. Security: AmOAuth2 (sfcc.metrics).

Retrieve time series data for all SCAPI hooks metrics including hook execution times and hook errors.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `from` (query, integer (int64))
    
    Start time for the query window, expressed as a Unix epoch timestamp in seconds.
    
    If not specified, defaults to one hour before `to`.
    
    Constraints:
    
    *   `from` must not resolve to a time more than 30 days before the request (matches the configured retention of the underlying metrics store).
    *   `to` minus `from` must not exceed 1 day.
    
    Requests violating either constraint return `400 Bad Request`.
    
      
    Minimum: 1. Example: `1672531200`.
*   `to` (query, integer (int64))
    
    End time for the query window, expressed as a Unix epoch timestamp in seconds.
    
    If not specified, defaults to the current time (now).
    
    Constraints:
    
    *   `to` minus `from` must not exceed 1 day.
    *   `from` must not resolve to a time more than 30 days before the request.
    
    Requests violating either constraint return `400 Bad Request`.
    
      
    Minimum: 1. Example: `1672534800`.

#### Responses

*   **200** Successfully retrieved SCAPI hooks metrics for the requested time window
    
    Media type: `application/json`. Schema: `MetricsDataResponse`.
    
    _Example: ScapiHooksMetricsResponseExample_ SCAPI Hooks metric response
    
    An illustrative response containing every visible SCAPI Hooks metric. Series names and datapoint values vary by organization and available data. Each data point covers one 1-minute bucket, where `timestamp` is the start of the bucket and `value` is the metric value for that bucket. See Time Series in the API overview.
    
    ```
    {
      "data": [
        {
          "metricId": "hookExecutionTimes",
          "title": "Hook Execution Times",
          "description": "Average SCAPI hook execution time, in milliseconds.",
          "unit": "ms",
          "dataSeries": [
            {
              "id": "zzxy_prd Shop average",
              "name": "zzxy_prd Shop average",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 45
                }
              ]
            },
            {
              "id": "zzxy_prd Data average",
              "name": "zzxy_prd Data average",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 35
                }
              ]
            }
          ]
        },
        {
          "metricId": "hookErrors",
          "title": "Hook Errors",
          "description": "Number of SCAPI hook errors per second, averaged over one minute.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy_prd.products",
              "name": "zzxy_prd.products",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 0.02
                }
              ]
            }
          ]
        }
      ]
    }
    ```
    
*   **400** Bad request - invalid time parameters
    
    Media type: `application/problem+json`. Schema: `InvalidTimeParameterErrorResponse | InvalidTimeRangeErrorResponse`.
    
    One of: `InvalidTimeParameterErrorResponse`, `InvalidTimeRangeErrorResponse`.
    
    _Example InvalidTimeParameterExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeRangeExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeParameterErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeRangeErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **403** Forbidden. Your access token is valid, but you don’t have the required permissions to access the resource.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: ForbiddenExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "title": "Forbidden",
      "detail": "Access to requested resource forbidden"
    }
    ```
    
*   **404** Metrics category not available for the organization
    
    Media type: `application/problem+json`. Schema: `CategoryNotFoundErrorResponse`.
    
    _Example CategoryNotFoundExample: same as GET /organizations/{organizationId}/metrics/overall 404 response._
    
    _Example CategoryNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 404 response._
    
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
    
*   **503** Metrics data temporarily unavailable
    
    Media type: `application/problem+json`. Schema: `MetricsNotAvailableErrorResponse`.
    
    _Example MetricsUnavailableExample: same as GET /organizations/{organizationId}/metrics/overall 503 response._
    
    _Example MetricsNotAvailableErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 503 response._
    

### GET Get Managed Runtime metrics

`GET /organizations/{organizationId}/metrics/mrt`

Operation ID: `getMrtMetrics`. Tags: Managed Runtime. Security: AmOAuth2 (sfcc.metrics).

Retrieve time series data for all Managed Runtime metrics including request counts, cache hits, error rates, SSR invocations, and request times.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `from` (query, integer (int64))
    
    Start time for the query window, expressed as a Unix epoch timestamp in seconds.
    
    If not specified, defaults to one hour before `to`.
    
    Constraints:
    
    *   `from` must not resolve to a time more than 30 days before the request (matches the configured retention of the underlying metrics store).
    *   `to` minus `from` must not exceed 1 day.
    
    Requests violating either constraint return `400 Bad Request`.
    
      
    Minimum: 1. Example: `1672531200`.
*   `to` (query, integer (int64))
    
    End time for the query window, expressed as a Unix epoch timestamp in seconds.
    
    If not specified, defaults to the current time (now).
    
    Constraints:
    
    *   `to` minus `from` must not exceed 1 day.
    *   `from` must not resolve to a time more than 30 days before the request.
    
    Requests violating either constraint return `400 Bad Request`.
    
      
    Minimum: 1. Example: `1672534800`.

#### Responses

*   **200** Successfully retrieved Managed Runtime metrics for the requested time window
    
    Media type: `application/json`. Schema: `MetricsDataResponse`.
    
    _Example: MrtMetricsResponseExample_ Managed Runtime metric response
    
    An illustrative response containing every visible Managed Runtime metric. Series names and datapoint values vary by organization and available data. Each data point covers one 1-minute bucket, where `timestamp` is the start of the bucket and `value` is the metric value for that bucket. See Time Series in the API overview.
    
    ```
    {
      "data": [
        {
          "metricId": "requestCount",
          "title": "Request Count",
          "description": "Number of Managed Runtime requests per minute, including cached, static asset, proxied, and SSR requests.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy.project-1.environment-1",
              "name": "zzxy.project-1.environment-1",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 400
                }
              ]
            }
          ]
        },
        {
          "metricId": "cacheHitRate",
          "title": "Cache Hits",
          "description": "Number of Managed Runtime requests served from the cache per minute.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy.project-1.environment-1",
              "name": "zzxy.project-1.environment-1",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 300
                }
              ]
            }
          ]
        },
        {
          "metricId": "errorRate",
          "title": "Error Rate",
          "description": "Percentage of Managed Runtime requests that return a given HTTP error status (0-100), with one series per status code (401, 403, 404, 502, 503, 504).",
          "unit": "%",
          "dataSeries": [
            {
              "id": "zzxy.502ErrorRate.project-1.environment-1",
              "name": "zzxy.502ErrorRate.project-1.environment-1",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 0.5
                }
              ]
            },
            {
              "id": "zzxy.404ErrorRate.project-1.environment-1",
              "name": "zzxy.404ErrorRate.project-1.environment-1",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 1
                }
              ]
            }
          ]
        },
        {
          "metricId": "lambdaInvocations",
          "title": "SSR Invocations",
          "description": "Number of SSR invocations per minute.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy.project-1.environment-1",
              "name": "zzxy.project-1.environment-1",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 125
                }
              ]
            }
          ]
        },
        {
          "metricId": "requestTime",
          "title": "Request Time",
          "description": "Duration of SSR requests at the 99th, 95th, and 50th percentiles, in seconds.",
          "unit": "s",
          "dataSeries": [
            {
              "id": "zzxy.p99.project-1.environment-1",
              "name": "zzxy.p99.project-1.environment-1",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 0.45
                }
              ]
            },
            {
              "id": "zzxy.p95.project-1.environment-1",
              "name": "zzxy.p95.project-1.environment-1",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 0.2
                }
              ]
            },
            {
              "id": "zzxy.p50.project-1.environment-1",
              "name": "zzxy.p50.project-1.environment-1",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 0.08
                }
              ]
            }
          ]
        }
      ]
    }
    ```
    
*   **400** Bad request - invalid time parameters
    
    Media type: `application/problem+json`. Schema: `InvalidTimeParameterErrorResponse | InvalidTimeRangeErrorResponse`.
    
    One of: `InvalidTimeParameterErrorResponse`, `InvalidTimeRangeErrorResponse`.
    
    _Example InvalidTimeParameterExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeRangeExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeParameterErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeRangeErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **403** Forbidden. Your access token is valid, but you don’t have the required permissions to access the resource.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: ForbiddenExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "title": "Forbidden",
      "detail": "Access to requested resource forbidden"
    }
    ```
    
*   **404** Metrics category not available for the organization
    
    Media type: `application/problem+json`. Schema: `CategoryNotFoundErrorResponse`.
    
    _Example CategoryNotFoundExample: same as GET /organizations/{organizationId}/metrics/overall 404 response._
    
    _Example CategoryNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 404 response._
    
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
    
*   **503** Metrics data temporarily unavailable
    
    Media type: `application/problem+json`. Schema: `MetricsNotAvailableErrorResponse`.
    
    _Example MetricsUnavailableExample: same as GET /organizations/{organizationId}/metrics/overall 503 response._
    
    _Example MetricsNotAvailableErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 503 response._
    

### GET Get Controller metrics

`GET /organizations/{organizationId}/metrics/controller`

Operation ID: `getControllerMetrics`. Tags: Controller. Security: AmOAuth2 (sfcc.metrics).

Retrieve time series data for all controller/pipeline metrics including total calls, average duration, and total errors.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `from` (query, integer (int64))
    
    Start time for the query window, expressed as a Unix epoch timestamp in seconds.
    
    If not specified, defaults to one hour before `to`.
    
    Constraints:
    
    *   `from` must not resolve to a time more than 30 days before the request (matches the configured retention of the underlying metrics store).
    *   `to` minus `from` must not exceed 1 day.
    
    Requests violating either constraint return `400 Bad Request`.
    
      
    Minimum: 1. Example: `1672531200`.
*   `to` (query, integer (int64))
    
    End time for the query window, expressed as a Unix epoch timestamp in seconds.
    
    If not specified, defaults to the current time (now).
    
    Constraints:
    
    *   `to` minus `from` must not exceed 1 day.
    *   `from` must not resolve to a time more than 30 days before the request.
    
    Requests violating either constraint return `400 Bad Request`.
    
      
    Minimum: 1. Example: `1672534800`.

#### Responses

*   **200** Successfully retrieved controller metrics for the requested time window
    
    Media type: `application/json`. Schema: `MetricsDataResponse`.
    
    _Example: ControllerMetricsResponseExample_ Controller metric response
    
    An illustrative response containing every visible Controller metric. Series names and datapoint values vary by organization and available data. Each data point covers one 1-minute bucket, where `timestamp` is the start of the bucket and `value` is the metric value for that bucket. See Time Series in the API overview.
    
    ```
    {
      "data": [
        {
          "metricId": "totalCalls",
          "title": "Total Calls",
          "description": "Number of pipeline executions per minute.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy_prd.checkout",
              "name": "zzxy_prd.checkout",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 12
                }
              ]
            }
          ]
        },
        {
          "metricId": "callsMean",
          "title": "Average Duration",
          "description": "Average pipeline execution time, in seconds.",
          "unit": "s",
          "dataSeries": [
            {
              "id": "zzxy_prd.checkout",
              "name": "zzxy_prd.checkout",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 0.1
                }
              ]
            }
          ]
        },
        {
          "metricId": "totalErrors",
          "title": "Total Errors",
          "description": "Number of pipeline errors per minute.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy_prd.checkout",
              "name": "zzxy_prd.checkout",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 1
                }
              ]
            }
          ]
        }
      ]
    }
    ```
    
*   **400** Bad request - invalid time parameters
    
    Media type: `application/problem+json`. Schema: `InvalidTimeParameterErrorResponse | InvalidTimeRangeErrorResponse`.
    
    One of: `InvalidTimeParameterErrorResponse`, `InvalidTimeRangeErrorResponse`.
    
    _Example InvalidTimeParameterExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeRangeExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeParameterErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeRangeErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **403** Forbidden. Your access token is valid, but you don’t have the required permissions to access the resource.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: ForbiddenExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "title": "Forbidden",
      "detail": "Access to requested resource forbidden"
    }
    ```
    
*   **404** Metrics category not available for the organization
    
    Media type: `application/problem+json`. Schema: `CategoryNotFoundErrorResponse`.
    
    _Example CategoryNotFoundExample: same as GET /organizations/{organizationId}/metrics/overall 404 response._
    
    _Example CategoryNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 404 response._
    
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
    
*   **503** Metrics data temporarily unavailable
    
    Media type: `application/problem+json`. Schema: `MetricsNotAvailableErrorResponse`.
    
    _Example MetricsUnavailableExample: same as GET /organizations/{organizationId}/metrics/overall 503 response._
    
    _Example MetricsNotAvailableErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 503 response._
    

### GET Get OCAPI metrics

`GET /organizations/{organizationId}/metrics/ocapi`

Operation ID: `getOcapiMetrics`. Tags: OCAPI. Security: AmOAuth2 (sfcc.metrics).

Retrieve time series data for all Open Commerce API metrics including total calls, average duration, total errors, and 4xx and 5xx error totals.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `from` (query, integer (int64))
    
    Start time for the query window, expressed as a Unix epoch timestamp in seconds.
    
    If not specified, defaults to one hour before `to`.
    
    Constraints:
    
    *   `from` must not resolve to a time more than 30 days before the request (matches the configured retention of the underlying metrics store).
    *   `to` minus `from` must not exceed 1 day.
    
    Requests violating either constraint return `400 Bad Request`.
    
      
    Minimum: 1. Example: `1672531200`.
*   `to` (query, integer (int64))
    
    End time for the query window, expressed as a Unix epoch timestamp in seconds.
    
    If not specified, defaults to the current time (now).
    
    Constraints:
    
    *   `to` minus `from` must not exceed 1 day.
    *   `from` must not resolve to a time more than 30 days before the request.
    
    Requests violating either constraint return `400 Bad Request`.
    
      
    Minimum: 1. Example: `1672534800`.
*   `ocapiCategory` (query, string) Filter by a case-sensitive Open Commerce API category. Common values include `shop`, `data`, and `mercury`. The value must be 1 to 100 characters long and contain only letters, digits, underscores, and hyphens. Wildcards and comma-separated lists aren't supported. Values with any other syntax return `400 Bad Request`. Queries with syntactically valid values that don't match any series return `200 OK` with empty series. When this parameter is set, metrics return one series per (category, resource) instead of one series per category.  
    Minimum length: 1. Maximum length: 100. Pattern: ^\[A-Za-z0-9\_-\]+$. Example: `shop`.
*   `ocapiApi` (query, string) Filter by a case-sensitive Open Commerce API resource name, such as `baskets`. The value must be 1 to 100 characters long and contain only letters, digits, underscores, and hyphens. Wildcards and comma-separated lists aren't supported. Values with any other syntax return `400 Bad Request`. A syntactically valid value with no matching data returns `200 OK` with empty series. When this parameter is set, metrics return one series per (category, resource) instead of one series per category. Omit this parameter to include all resources.  
    Minimum length: 1. Maximum length: 100. Pattern: ^\[A-Za-z0-9\_-\]+$. Example: `baskets`.

#### Responses

*   **200** Successfully retrieved OCAPI metrics for the requested time window
    
    Media type: `application/json`. Schema: `MetricsDataResponse`.
    
    _Example: OcapiMetricsResponseExample_ OCAPI metric response
    
    An illustrative response containing every visible OCAPI metric. Series names and datapoint values vary by organization, filters, and available data. Each data point covers one 1-minute bucket, where `timestamp` is the start of the bucket and `value` is the metric value for that bucket. See Time Series in the API overview.
    
    ```
    {
      "data": [
        {
          "metricId": "totalCalls",
          "title": "Total Calls",
          "description": "Number of OCAPI calls per minute.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy_prd.shop",
              "name": "zzxy_prd.shop",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 50
                }
              ]
            }
          ]
        },
        {
          "metricId": "callsMean",
          "title": "Average Duration",
          "description": "Average OCAPI call duration, in seconds.",
          "unit": "s",
          "dataSeries": [
            {
              "id": "zzxy_prd.shop",
              "name": "zzxy_prd.shop",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 0.1
                }
              ]
            }
          ]
        },
        {
          "metricId": "totalErrors",
          "title": "Total Errors",
          "description": "Number of OCAPI errors (4xx or 5xx) per minute.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy_prd.shop",
              "name": "zzxy_prd.shop",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 2
                }
              ]
            }
          ]
        },
        {
          "metricId": "errors4xx",
          "title": "Total 4xx Errors",
          "description": "Number of OCAPI 4xx errors per minute.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy_prd.shop",
              "name": "zzxy_prd.shop",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 2
                }
              ]
            }
          ]
        },
        {
          "metricId": "errors5xx",
          "title": "Total 5xx Errors",
          "description": "Number of OCAPI 5xx errors per minute.",
          "unit": "",
          "dataSeries": [
            {
              "id": "zzxy_prd.shop",
              "name": "zzxy_prd.shop",
              "data": [
                {
                  "timestamp": 1790812800,
                  "value": 0
                }
              ]
            }
          ]
        }
      ]
    }
    ```
    
*   **400** Bad request - invalid time parameters or OCAPI filter syntax
    
    Media type: `application/problem+json`. Schema: `InvalidTimeParameterErrorResponse | InvalidTimeRangeErrorResponse | InvalidApiFilterErrorResponse`.
    
    One of: `InvalidTimeParameterErrorResponse`, `InvalidTimeRangeErrorResponse`, `InvalidApiFilterErrorResponse`.
    
    _Example InvalidTimeParameterExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeRangeExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeParameterErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example InvalidTimeRangeErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 400 response._
    
    _Example: InvalidOcapiApiExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/bad-request",
      "title": "Bad Request",
      "detail": "Invalid syntax for filter 'ocapiApi'. It must contain only letters, digits, underscores, or hyphens and be 1 to 100 characters long.",
      "filterName": "ocapiApi",
      "filterValue": "baskets*"
    }
    ```
    
    _Example: InvalidApiFilterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-api-filter",
      "detail": "Invalid syntax for filter 'apiFamily'.",
      "title": "Invalid Api Filter"
    }
    ```
    
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **403** Forbidden. Your access token is valid, but you don’t have the required permissions to access the resource.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: ForbiddenExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "title": "Forbidden",
      "detail": "Access to requested resource forbidden"
    }
    ```
    
*   **404** Metrics category not available for the organization
    
    Media type: `application/problem+json`. Schema: `CategoryNotFoundErrorResponse`.
    
    _Example CategoryNotFoundExample: same as GET /organizations/{organizationId}/metrics/overall 404 response._
    
    _Example CategoryNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 404 response._
    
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
    
*   **503** Metrics data temporarily unavailable
    
    Media type: `application/problem+json`. Schema: `MetricsNotAvailableErrorResponse`.
    
    _Example MetricsUnavailableExample: same as GET /organizations/{organizationId}/metrics/overall 503 response._
    
    _Example MetricsNotAvailableErrorResponseExample: same as GET /organizations/{organizationId}/metrics/overall 503 response._
    

## Schemas

### OrganizationId

An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).

Type: `string`.

Pattern: ^f\_ecom\_\[a-z\]{4}\_(prd|stg|dev|s\[0-9\]{2}|\[0-9\]{3})$. Example: `f_ecom_zzxy_prd`.

### MetricsDataResponse

Response containing metrics data for a requested category

*   `data` (_array of Metric_, required) Array of metrics for the requested category

_Example_

```
{
  "data": [
    {
      "metricId": "totalCalls",
      "title": "Total Platform Requests",
      "description": "Number of platform requests per minute.",
      "unit": "",
      "dataSeries": [
        {
          "id": "zzxy_prd Calls per Minute",
          "name": "zzxy_prd Calls per Minute",
          "data": [
            {
              "timestamp": 1640995200,
              "value": 1250.5
            }
          ]
        }
      ]
    }
  ]
}
```

### InvalidTimeParameterErrorResponse

Returned when an invalid time parameter format is provided

Includes all fields of `ErrorResponse`.

*   `parameter` (_string_, required) The invalid parameter name that caused the error  
    Maximum length: 100. Example: `from`.

### InvalidTimeRangeErrorResponse

Returned when the time range is invalid - `from` isn't earlier than `to`, the window is shorter than 60 seconds or longer than one day, `from` is outside the 30-day lookback, or `to` is more than 60 seconds in the future. The `detail` message states which constraint was violated.

Includes all fields of `ErrorResponse`.

*   `fromValue` (_integer (int64)_, required) The from parameter value that caused the error  
    Example: `1672534800`.
*   `toValue` (_integer (int64)_, required) The to parameter value that caused the error  
    Example: `1672531200`.

### ErrorResponse

*   `title` (_string_, required) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization  
    Maximum length: 256. Example: `You do not have enough credit`.
*   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
    Maximum length: 2048. Example: `NotEnoughMoney`.
*   `detail` (_string_, required) A human-readable explanation specific to this occurrence of the problem.  
    Example: `Your current balance is 30, but that costs 50`.
*   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
    Maximum length: 2048. Example: `/account/12345/msgs/abc`.

### CategoryNotFoundErrorResponse

Returned when a metrics category is not found or not available

Includes all fields of `ErrorResponse`.

*   `category` (_string_) The requested category that was not found  
    Maximum length: 50. Example: `unknown-category`.
*   `organizationId` (_OrganizationId_)

### MetricsNotAvailableErrorResponse

Returned when metrics data is temporarily unavailable

Includes all fields of `ErrorResponse`.

*   `organizationId` (_OrganizationId_)

### ThirdPartyServiceId

Third party service identifier, typically a hostname (e.g. `payment.example.com`). The list of services is customer-configured.

Type: `string`.

Minimum length: 1. Maximum length: 100. Pattern: ^\[A-Za-z0-9\_-\]+(\\.\[A-Za-z0-9\_-\]+)\*$. Example: `payment.example.com`.

### InvalidApiFilterErrorResponse

Returned when a filter value has invalid syntax (apiFamily, apiName, ocapiCategory, ocapiApi, thirdPartyServiceId). The `detail` message also lists the characters allowed for that filter. A syntactically valid value that matches no data isn't an error; it returns `200 OK` with empty series.

Includes all fields of `ErrorResponse`.

*   `filterName` (_string_, required) The filter parameter name that received an invalid value  
    Maximum length: 100. Example: `apiFamily`.
*   `filterValue` (_string_, required) The invalid value provided for the filter  
    Maximum length: 100. Example: `family*`.

### Metric

A single metric with its metadata and time series data

*   `metricId` (_MetricId_, required)
*   `title` (_string_, required) Human-readable title of the metric  
    Minimum length: 1. Maximum length: 200. Example: `Total Platform Requests`.
*   `description` (_string_, required) Description of what this metric measures  
    Minimum length: 1. Maximum length: 500. Example: `Number of platform requests per minute.`.
*   `unit` (_string_, nullable) Unit of measurement for the metric values. Optional: omitted (or empty) when the unit is implied by the metric title (e.g. "Number of Calls", "Storefront Requests" - count metrics).  
    Minimum length: 0. Maximum length: 50. Example: `s`.
*   `dataSeries` (_array of DataSeries_, required) Data series for this metric across different realms/filters

### MetricId

Unique identifier for a metric type

Type: `string`.

Minimum length: 1. Maximum length: 100. Pattern: ^\[a-zA-Z0-9\_-\]+$. Example: `totalCalls`.

### DataSeries

Time series data for a specific realm/filter combination

*   `id` (_DataSeriesId_, required)
*   `name` (_string_, required) Human-readable name of the data series  
    Minimum length: 1. Maximum length: 200. Example: `example-series`.
*   `data` (_array of DataPoint_, required) Array of time series data points, ordered by timestamp. Each point covers one 1-minute bucket (30-minute buckets for eCDN metrics). Counter-based count metrics (for example the Overall, Sales, Controller, Open Commerce API, and third-party call and error counts) report `0` for buckets with no new events, and their first point is one bucket (60 seconds) after `from`, because each value is the difference between consecutive counter readings. Other metrics, such as durations and percentages, start at `from` and omit buckets that have no recorded value, so a series can contain gaps or no points at all.

### DataSeriesId

Identifier of a data series within a metric. The identifier is not always unique. A configured query with no matching series uses the metric identifier as the fallback value.

Type: `string`.

Minimum length: 1. Maximum length: 200. Example: `example-series`.

### DataPoint

A single time series data point

*   `timestamp` (_integer_, required) Unix timestamp, in seconds, of the start of the bucket that the data point covers  
    Minimum: 0. Example: `1640995200`.
*   `value` (_number_, required) Metric value for the bucket. Never null; buckets without a value are omitted from `data`.  
    Example: `1250.5`.