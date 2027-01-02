---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ee067b203509d1aec8b0134e877a04bf0d40b7c4bfe05b4e6addd3459d95c214
title: External Authorization Policy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/policies-included-external-authorization.md
canonical_url: https://docs.mulesoft.com/gateway/latest/policies-included-external-authorization
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c2c82e5f6b5d6e44ff1979e589e85b375b4a0c88d57bd6ae8053a9efdc139c39
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.15"
latest: true
---
---
product: Omni Gateway
version: 1.15
is-latest-version: true
keywords: external authorization, authorization, flex gateway, gateway, policy
---

# External Authorization Policy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Policy name</strong></p></td><td><p>External Authorization</p></td></tr><tr><td><p><strong>Summary</strong></p></td><td><p>Authenticates requests with an external gRPC or HTTP authorization service</p></td></tr><tr><td><p><strong>Category</strong></p></td><td><p>Security</p></td></tr><tr><td><p><strong>First Omni Gateway version available</strong></p></td><td><p>v1.6.0</p></td></tr><tr><td><p><strong>Release Notes</strong></p></td><td><p><a href="https://docs.mulesoft.com/release-notes/gateway/policies/external-authorization-release-notes">External Authorization Policy</a></p></td></tr><tr><td><p><strong>Returned Status Codes</strong></p></td><td><p>403 - Forbidden, invalid client application credentials</p></td></tr></tbody></table>

## Summary

The External Authorization policy forwards incoming client HTTP requests to an external gRPC or HTTP
authorization service to determine if the client HTTP request is authorized to access the upstream
service. If the request is authorized, Omni Gateway allows the request to pass to the upstream
service. For unauthorized accesses, Omni Gateway returns a `403` forbidden request error.

To forward request headers, such as an authorization token header, from the client HTTP request to
the authorization service, configure the **Allowed Headers** parameter. Additionally, for HTTP
authorization servers, use the **Headers to add** parameter to inject new headers into the
authorization request.

> [!IMPORTANT] Omni Gateway sends headers to the authorization service encoded in bytes. To send
> headers encoded in utf8, set the environment variable `FLEX_HEADER_RAW_VALUE_ENABLE=false`.

The External Authorization policy can also modify the client HTTP request and response headers with
additional information returned from the authorization service. For example, if an authorized user
makes a request with an access token header that corresponds to a username, the authorization
service can return a `username` header for Omni Gateway to append to the client HTTP request.

For gRPC authorization servers, if the authorization service returns headers with the authorization
response, Omni Gateway either appends these headers to the client HTTP request or overwrites the
header if it is present in the client request.

For HTTP authorization servers, you can configure what headers to append, overwrite, or ignore.
Policies with an HTTP server configured can also modify the client response returned from the
upstream service.

The External Authorization policy is an extension of the External Authorization filter native to
Envoy. To learn more about the External Authorization filter, see
[External Authorization Filter](https://www.envoyproxy.io/docs/envoy/latest/configuration/http/http_filters/ext_authz_filter).
Not all External Authorization filter parameters are available to the External Authorization policy.
To find what parameters are configurable, see
[Configure Policy Parameters](#configuring-policy-parameters).

> [!NOTE] If other policies modify the incoming HTTP request, ensure that you order the policies
> depending on if these modification must be present before sending the request to the authorization
> service. For more information about ordering policies, see [Ordering Policies](https://docs.mulesoft.com/gateway/latest/policies-reorder).

## Configure Policy Parameters

To configure your policy parameters, see the following parameter references for the mode your Omni
Gateway is running in:

- [Omni Gateway Local Mode](#local-mode)

- [Managed Omni Gateway and Omni Gateway Connected Mode](#connected-mode)

### Omni Gateway Local Mode

When you apply the policy via declarative configuration files, Refer to the following policy
definition and table of parameters:

```yaml
- policyRef:
    name: native-ext-authz-flex
  config:
    uri: <string> // REQUIRED
    serverType: <string> // REQUIRED, default "grpc"
    serverApiVersion: <string> // REQUIRED, default `v3`
    serviceRequestHeadersToAdd: <object-array> // OPTIONAL
      - key: <string>
        value: <string>
    serviceResponseUpstreamHeaders: <string-array> // OPTIONAL
    serviceResponseUpstreamHeadersToAppend: <string-array> // OPTIONAL
    serviceResponseClientHeaders: <string-array> // OPTIONAL
    serviceResponseClientHeadersOnSuccess: <string-array> // OPTIONAL
    pathPrefix: <string> // OPTIONAL
    requestTimeout: <number> // REQUIRED, default `5000`
    includePeerCertificate: <boolean> // REQUIRED, default `false`
    allowedHeaders: <string-array> // OPTIONAL
    enableCache: <boolean> // OPTIONAL, default `false`
    cache: <object> // OPTIONAL
      keyHeaders: <string-array>
      keyQueryParams: <string-array>
      ttlSeconds: <number> // default `300`
      maxEntries: <number> // default `10000`
      cacheDecisions: <string> // default `allowAndDeny`
```

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Required or Optional</th><th>Default Value</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><code>uri</code></p></div></div></td><td><div><div><p>Required</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>External authorization service URI. With a gRPC type server, define the URI by using this format: <code>h2://&lt;ext.authz.com&gt;:&lt;port&gt;</code>.</p></div></div></td></tr><tr><td><div><div><p><code>serverType</code></p></div></div></td><td><div><div><p>Required</p></div></div></td><td><div><div><p><code>grpc</code></p></div></div></td><td><div><div><p>Type of external server. Supported values are <code>grpc</code> and <code>http</code>.</p></div></div></td></tr><tr><td><div><div><p><code>serverApiVersion</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p><code>v3</code></p></div></div></td><td><div><div><p>Transport protocol API version. Supported values are <code>v3</code> and <code>v2</code>.</p></div></div></td></tr><tr><td><div><div><p><code>includePeerCertificate</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div><div><p>If <code>true</code>, includes peer certificates in the authorization server request. Supported values are <code>true</code> and <code>false</code>.</p></div></div></td></tr><tr><td><div><div><p><code>serviceRequestHeadersToAdd</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>Defines custom headers and their value to inject into the authorization service request. This parameter is available for <code>HTTP</code> type serves.</p></div></div></td></tr><tr><td><div><div><p><code>serviceRequestHeadersToAdd.key</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>Name of the new header to add.</p></div></div></td></tr><tr><td><div><div><p><code>serviceRequestHeadersToAdd.value</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>Value of the new header to add.</p></div></div></td></tr><tr><td><div><div><p><code>serviceResponseUpstreamHeaders</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>Specifies the headers from the authorization response to add to the client request to the upstream service. Omni Gateway overwrites coexisting headers. This parameter is available for <code>HTTP</code> type serves.</p></div></div></td></tr><tr><td><div><div><p><code>serviceResponseUpstreamHeadersToAppend</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>Specifies the headers from the authorization response to add to the client request to the upstream service. Omni Gateway appends coexisting headers. This parameter is available for <code>HTTP</code> type serves.</p></div></div></td></tr><tr><td><div><div><p><code>serviceResponseClientHeaders</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>Specifies the headers from the authorization response to add to the client response returned from the upstream service. Omni Gateway overwrites existing headers. This parameter is available for <code>HTTP</code> type serves.</p></div></div></td></tr><tr><td><div><div><p><code>serviceResponseClientHeadersOnSuccess</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>Specifies the headers from the authorization response to add to the client response returned from the upstream service if the request is successfully authorized. Omni Gateway overwrites existing headers. This parameter is available for <code>HTTP</code> type serves.</p></div></div></td></tr><tr><td><div><div><p><code>pathPrefix</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>Sets a prefix to the value of the <code>Path</code> authorization request header if present.</p></div></div></td></tr><tr><td><div><div><p><code>requestTimeout</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p><code>5000</code></p></div></div></td><td><div><div><p>Maximum time in milliseconds the policy waits for a response from the authentication service.</p></div></div></td></tr><tr><td><div><div><p><code>allowedHeaders</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>Specifies the headers from the client HTTP request to propagate to authorization request. By default, requests sent to gRPC servers include all client headers. Requests sent to HTTP servers don’t include any client headers. If you list allowed headers for either server type, requests include only the listed headers.</p></div></div></td></tr><tr><td><div><div><p><code>enableCache</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div><div><p>If <code>true</code>, Omni Gateway caches authorization decisions and skips the call to the authorization service for matching requests. See <a href="#authorization-decision-caching">Authorization Decision Caching</a>.</p></div><div><p>If <code>enableCache</code> is <code>true</code> and you set any of <code>serviceResponseUpstreamHeaders</code>, <code>serviceResponseUpstreamHeadersToAppend</code>, <code>serviceResponseClientHeaders</code>, or <code>serviceResponseClientHeadersOnSuccess</code>, the policy logs a warning and runs without the cache. These parameters copy headers from the authorization service response, and a cached decision has no response to copy them from.</p></div></div></td></tr><tr><td><div><div><p><code>cache.keyHeaders</code></p></div></div></td><td><div><div><p>Required unless <code>cache.keyQueryParams</code> is set</p></div></div></td><td><div><div><p><code>[]</code></p></div></div></td><td><div><div><p>Request headers that identify the client. Omni Gateway uses the values of these headers to build the cache key. If you set neither <code>cache.keyHeaders</code> nor <code>cache.keyQueryParams</code>, the policy logs a warning and runs without the cache.</p></div></div></td></tr><tr><td><div><div><p><code>cache.keyQueryParams</code></p></div></div></td><td><div><div><p>Required unless <code>cache.keyHeaders</code> is set</p></div></div></td><td><div><div><p><code>[]</code></p></div></div></td><td><div><div><p>Request query parameters that identify the client. Omni Gateway uses the values of these query parameters to build the cache key. If you set neither <code>cache.keyHeaders</code> nor <code>cache.keyQueryParams</code>, the policy logs a warning and runs without the cache.</p></div></div></td></tr><tr><td><div><div><p><code>cache.ttlSeconds</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p><code>300</code></p></div></div></td><td><div><div><p>Time in seconds that Omni Gateway keeps a cached decision. The maximum is <code>3600</code>, and Omni Gateway reduces larger values to <code>3600</code>. A value of <code>0</code> means decisions are never cached.</p></div></div></td></tr><tr><td><div><div><p><code>cache.maxEntries</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p><code>10000</code></p></div></div></td><td><div><div><p>Maximum number of decisions each worker thread keeps in the cache. When the limit is reached, Omni Gateway discards the least recently used decision.</p></div></div></td></tr><tr><td><div><div><p><code>cache.cacheDecisions</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p><code>allowAndDeny</code></p></div></div></td><td><div><div><p>Decisions to cache. Supported values are <code>allowAndDeny</code>, <code>allowOnly</code>, and <code>denyOnly</code>.</p></div></div></td></tr></tbody></table>

> [!NOTE] Leaving a required value blank configures the parameter as the default value. No value is
> configured for optional values left blank.

### Resource Configuration Example

In the following configuration, a gRPC authorization service receives a request that includes the
peer certificates and authorization token header:

```yaml
- policyRef:
    name: native-ext-authz-flex
  config:
    uri: h2://ext-authz-grpc-service:9001
    serverType: "grpc"
    includePeerCertificate: "true"
    allowedHeaders:
      - access-token
```

### Managed Omni Gateway and Omni Gateway Connected Mode

When you apply the policy from the UI, the following parameters are displayed:

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>Parameter</strong></th><th><strong>Description</strong></th></tr></thead><tbody><tr><td><div><div><p>External authorization service URI</p></div></div></td><td><div><div><p>External authorization service URI. With a gRPC type server, define the URI as <code>\h2://&lt;ext.authz.com&gt;:&lt;port&gt;</code>.</p></div></div></td></tr><tr><td><div><div><p>External authorization server type</p></div></div></td><td><div><div><p>Type of external server.</p></div></div></td></tr><tr><td><div><div><p>Server API version</p></div></div></td><td><div><div><p>Transport protocol API version.</p></div></div></td></tr><tr><td><div><div><p>Include peer certificates in the authorization server request</p></div></div></td><td><div><div><p>Includes peer certificates in the authorization server request.</p></div></div></td></tr><tr><td><div><div><p>Path prefix</p></div></div></td><td><div><div><p>Sets a prefix to the value of the <code>Path</code> authorization request header if present.</p></div></div></td></tr><tr><td><div><div><p>Request timeout</p></div></div></td><td><div><div><p>Maximum time in milliseconds the policy waits for a response from the authentication service. By default, the request timeout is 5000 milliseconds.</p></div></div></td></tr><tr><td><div><div><p>Allowed headers</p></div></div></td><td><div><div><p>By default, requests sent to gRPC servers include all client headers and requests sent to HTTP servers don’t include any client headers. If you list allowed headers for either server type, requests include only the listed headers.</p></div></div></td></tr><tr><td><div><div><p>Enable cache</p></div></div></td><td><div><div><p>Caches authorization decisions. Disabled by default. See <a href="#authorization-decision-caching">Authorization Decision Caching</a>.</p></div></div></td></tr><tr><td><div><div><p>Cache</p></div></div></td><td><div><div><p>Group of cache parameters. Shown only when <strong>Enable cache</strong> is selected.</p></div></div></td></tr><tr><td><div><div><p>TTL (seconds)</p></div></div></td><td><div><div><p>Time in seconds that Omni Gateway keeps a cached decision. By default, the TTL is 300 seconds. The maximum is 3600 seconds, and Omni Gateway reduces larger values to 3600. A value of 0 means decisions are never cached.</p></div></div></td></tr><tr><td><div><div><p>Max entries</p></div></div></td><td><div><div><p>Maximum number of decisions each worker thread keeps in the cache. By default, the maximum is 10000 entries. When the limit is reached, Omni Gateway discards the least recently used decision.</p></div></div></td></tr><tr><td><div><div><p>Key headers</p></div></div></td><td><div><div><p>Request headers that identify the client. Omni Gateway uses the values of these headers to build the cache key. Required unless <strong>Key query parameters</strong> is set.</p></div></div></td></tr><tr><td><div><div><p>Key query parameters</p></div></div></td><td><div><div><p>Request query parameters that identify the client. Omni Gateway uses the values of these query parameters to build the cache key. Required unless <strong>Key headers</strong> is set.</p></div></div></td></tr><tr><td><div><div><p>Cache decisions</p></div></div></td><td><div><div><p>Decisions to cache: <strong>Allow and deny</strong>, <strong>Allow only</strong>, or <strong>Deny only</strong>. By default, Omni Gateway caches both allow and deny decisions.</p></div></div></td></tr></tbody></table>

## How This Policy Works

The following diagram demonstrates the order in which requests and responses flow during the
External Authorization policy execution:

![A sequence diagram that illustrates the interaction between a user, an API gateway, a database, and an API](/mulesoft/current/en-us/gateway/latest/_images/ext-auth-policy.png)

1.  The client makes an HTTP request to the API instance exposed by Omni Gateway.

2.  Omni Gateway forwards the request consisting of the client’s request and headers to the
    authorization service.

3.  The authorization services sends the authorization response back to Omni Gateway:

    - If the request isn’t authorized, Omni Gateway appends any necessary headers and returns a
      `403` forbidden access code to the client.

    - If the request is authorized, Omni Gateway appends the header data to the client request, if
      necessary, and allows the request to pass to the upstream service.

4.  Omni Gateway appends any necessary headers and returns the response as normal.

## Authorization Decision Caching

The policy can cache authorization decisions. By default, Omni Gateway calls the authorization
service for every request. To reduce load on the service and request latency, set `enableCache` to
`true`.

Omni Gateway builds a cache key from the values of all configured request headers
(`cache.keyHeaders`) and query parameters (`cache.keyQueryParams`). Two requests share a cached
decision only if every configured value matches. If the cache has a decision for the key, Omni
Gateway applies it and skips the call to the authorization service.

- A request with none of the configured values isn’t cached.

- A missing header and an empty header are different values.

- For a repeated query parameter, Omni Gateway uses the first value.

- Omni Gateway doesn’t cache errors, timeouts, or invalid responses.

Include every value the authorization service uses to decide, such as a tenant header and the token.
Otherwise, Omni Gateway can reuse a decision for a request it shouldn’t apply to.

### Cache Behavior

The cache is best effort and per worker thread:

- Each worker thread in each replica has its own cache, so the first request from a caller on each
  worker still calls the authorization service. Expect up to one call per caller, per worker thread,
  per replica, every `cache.ttlSeconds`. Use this to size the authorization service.

- `cache.maxEntries` applies to each worker thread separately.

- Each policy instance has its own cache. A restart or policy configuration change clears it.

### Cached Decision Limitations

A cached decision doesn’t reproduce everything from the original authorization response:

- Headers the authorization service adds to allowed requests aren’t added on a cache hit. A gRPC
  service can add these even if you set no `serviceResponse*` parameter. If the upstream service
  relies on such a header, such as a user ID, don’t enable caching.

- A cached deny returns only the original status code, with an empty body and no headers.

- Upstream responses never change a cached decision. If the service allows a request and the
  upstream returns `401` or `500`, the caller stays cached as allowed.

A revoked credential keeps working until its cached decision expires, on every worker thread that
cached it. You can’t remove a single entry. To reduce the risk, set a shorter `cache.ttlSeconds`, or
set `cache.cacheDecisions` to `denyOnly` so valid callers are always checked.

### Caching Configuration Example

In the following configuration, Omni Gateway caches only allow decisions for 60 seconds, per value
of the `access-token` header:

```yaml
- policyRef:
    name: native-ext-authz-flex
  config:
    uri: h2://ext-authz-grpc-service:9001
    serverType: "grpc"
    enableCache: true
    cache:
      keyHeaders:
        - access-token
      ttlSeconds: 60
      cacheDecisions: allowOnly
```
