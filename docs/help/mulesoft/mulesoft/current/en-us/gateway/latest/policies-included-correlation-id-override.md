---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6e1486e147328becaaf5bc1926bd03a32ed2252c0a00ac59a754c414a15c46a1
title: Correlation ID Override Policy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/policies-included-correlation-id-override.md
canonical_url: https://docs.mulesoft.com/gateway/latest/policies-included-correlation-id-override
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2c9cf1fe2b6bdbf409a05dc53f3527e3e892c6078a7519fb947247fb6addeadb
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
keywords: api gateway, flex gateway, gateway, policy, correlation id, troubleshooting, request tracking
---

# Correlation ID Override Policy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Policy Name</strong></p></td><td><p>Correlation ID Override</p></td></tr><tr><td><p><strong>Summary</strong></p></td><td><p>Overrides the global correlation ID header and generation expression for an API</p></td></tr><tr><td><p><strong>Category</strong></p></td><td><p>Troubleshooting</p></td></tr><tr><td><p><strong>First Omni Gateway version available</strong></p></td><td><p>v1.15.0</p></td></tr><tr><td><p><strong>Release Notes</strong></p></td><td><p><a href="https://docs.mulesoft.com/release-notes/gateway/policies/correlation-id-override-release-notes">Correlation ID Override Policy</a></p></td></tr><tr><td><p><strong>Returned Status Codes</strong></p></td><td><p>No return codes exist for this policy</p></td></tr></tbody></table>

## Summary

The Correlation ID Override policy replaces the global correlation ID header and generation
expression for an API. A correlation ID is a value that identifies a request across Omni Gateway,
your upstream services, and your tracing backend. Use this policy to change the name of the header
that carries the correlation ID and how Omni Gateway generates the ID when a request doesn’t include
one.

Use this policy when an API needs correlation IDs that differ from the global settings. For example,
you can:

- Generate a unique ID for each request with `uuid()`, so you can follow a single request through
  your logs.

- Add a prefix with `prefix(uuid(), 'REQ-')`, so you can tell which API or application created the
  ID.

- Add a suffix with `suffix(uuid(), '-gw')`, so you can tell that Omni Gateway created the ID.

- Add a timestamp with `timestamp()`, so you can see when the ID was generated.

- Combine values with `concat(a, b, …​)`, or change text with `replace(str, from, to)`, to match the
  ID format that your other systems expect.

See [Generation Expressions](#generation-expressions) for the full list of functions.

## Configure Policy Parameters

### Omni Gateway Local Mode

When you apply the policy via declarative configuration files, Refer to the following policy
definition and table of parameters:

\- policyRef: name: correlation-id-override-flex config: header: <string> // REQUIRED
generationExpression: <string> // REQUIRED

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Required or Optional</th><th>Default Value</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><code>header</code></p></div></div></td><td><div><div><p>Required</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>Name of the request header that carries the correlation ID. If the request doesn’t include this header, Omni Gateway generates a correlation ID and adds the header to the request.</p></div></div></td></tr><tr><td><div><div><p><code>generationExpression</code></p></div></div></td><td><div><div><p>Required</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>Expression that generates the correlation ID when the request doesn’t include the header. For example, <code>prefix(uuid(), 'REQ-')</code>.</p></div><div><p>See <a href="#generation-expressions">Generation Expressions</a> for the supported functions.</p></div></div></td></tr></tbody></table>

### Managed Omni Gateway and Omni Gateway Connected Mode

When you apply the policy from the UI, the following parameters are displayed:

### Basic Configuration

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Element</th><th>Required</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>Header</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Name of the request header that carries the correlation ID. If the request doesn’t include this header, Omni Gateway generates a correlation ID and adds the header to the request.</p></div></div></td></tr><tr><td><div><div><p>Generation expression</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Expression that generates the correlation ID when the request doesn’t include the header. For example, <code>prefix(uuid(), 'REQ-')</code>.</p></div><div><p>See <a href="#generation-expressions">Generation Expressions</a> for the supported functions.</p></div></div></td></tr></tbody></table>

## How This Policy Works

The Correlation ID Override policy replaces the global correlation ID configuration for an API. The
policy doesn’t merge with the global configuration. The API uses only the header and generation
expression that you set in the policy, and other APIs keep using the global configuration. If no
global correlation ID is configured, the policy enables the correlation ID for that API only.

For each request, Omni Gateway resolves the correlation ID as follows:

<table><colgroup><col> <col></colgroup><thead><tr><th>Request</th><th>Correlation ID</th></tr></thead><tbody><tr><td><div><div><p>Includes the header</p></div></div></td><td><div><div><p>The value the client sent. Omni Gateway doesn’t apply the generation expression.</p></div></div></td></tr><tr><td><div><div><p>Doesn’t include the header</p></div></div></td><td><div><div><p>A new value generated by the generation expression, different for each request. Omni Gateway adds the header to the request.</p></div></div></td></tr><tr><td><div><div><p>Includes the header with an empty value</p></div></div></td><td><div><div><p>Omni Gateway treats the header as missing and generates a value.</p></div></div></td></tr><tr><td><div><div><p>Includes the header more than once</p></div></div></td><td><div><div><p>The first value. Omni Gateway forwards all values as received.</p></div></div></td></tr></tbody></table>

The header name isn’t case-sensitive. Omni Gateway never removes a header that the client sends.

For every request, Omni Gateway then:

- Forwards the header with the correlation ID to the upstream service.

- Adds a `correlation.id` member to the W3C `baggage` header, so OpenTelemetry-instrumented services
  downstream receive the correlation ID. Omni Gateway keeps the other members of the `baggage`
  header, and replaces an existing `correlation.id` member.

- Adds a `correlation.id` attribute to the spans of the request when tracing is enabled and the
  request is sampled, so you can search traces by correlation ID.

### When the Global Configuration Uses a Different Header

If the global configuration and the policy use different headers, the API uses only the policy
header. For example, the global configuration uses `X-Correlation-Id` and the policy uses
`X-Api-Correlation-Id`:

- If the request includes neither header, the upstream service receives `X-Api-Correlation-Id` with
  a generated value. Omni Gateway doesn’t add `X-Correlation-Id`.

- If the request includes `X-Api-Correlation-Id`, the upstream service receives it unchanged, and
  the value is the correlation ID.

- If the request includes only `X-Correlation-Id`, Omni Gateway forwards it unchanged as an ordinary
  header and adds `X-Api-Correlation-Id` with a generated value. The generated value is the
  correlation ID.

### Generation Expressions

A generation expression combines the following functions and string literals:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Function</th><th>Description</th><th>Example</th></tr></thead><tbody><tr><td><div><div><p><code>uuid()</code></p></div></div></td><td><div><div><p>Generates a random universally unique identifier (UUID).</p></div></div></td><td><div><div><p><code>uuid()</code> returns <code>0b7e1c9a-5d2f-4c1e-9a3b-6f8e2d4c1a7b</code>.</p></div></div></td></tr><tr><td><div><div><p><code>timestamp()</code></p></div></div></td><td><div><div><p>Returns the current time in milliseconds since the Unix epoch.</p></div></div></td><td><div><div><p><code>timestamp()</code> returns <code>1761656400000</code>.</p></div></div></td></tr><tr><td><div><div><p><code>prefix(expr, str)</code></p></div></div></td><td><div><div><p>Adds <code>str</code> to the beginning of the value of <code>expr</code>.</p></div></div></td><td><div><div><p><code>prefix(uuid(), 'REQ-')</code> returns <code>REQ-0b7e1c9a-…​</code>.</p></div></div></td></tr><tr><td><div><div><p><code>suffix(expr, str)</code></p></div></div></td><td><div><div><p>Adds <code>str</code> to the end of the value of <code>expr</code>.</p></div></div></td><td><div><div><p><code>suffix(uuid(), '-gw')</code> returns <code>0b7e1c9a-…​-gw</code>.</p></div></div></td></tr><tr><td><div><div><p><code>concat(a, b, …​)</code></p></div></div></td><td><div><div><p>Joins the arguments in order.</p></div></div></td><td><div><div><p><code>concat('gw', '-', uuid())</code> returns <code>gw-0b7e1c9a-…​</code>.</p></div></div></td></tr><tr><td><div><div><p><code>replace(str, from, to)</code></p></div></div></td><td><div><div><p>Replaces every <code>from</code> in <code>str</code> with <code>to</code>.</p></div></div></td><td><div><div><p><code>replace(uuid(), '-', '')</code> returns <code>0b7e1c9a5d2f4c1e…​</code>.</p></div></div></td></tr></tbody></table>

Use single or double quotes for string literals, for example `'REQ-'` or `"REQ-"`. You can nest
functions. For example, `prefix(replace(uuid(), '-', ''), 'REQ-')` generates `REQ-` followed by 32
hexadecimal characters.

An expression can be nested at most 32 levels deep, and can’t generate a value longer than 8192
bytes.

## Example Configurations

The following examples demonstrate common configuration patterns for the Correlation ID Override
policy.

### Generate a UUID

In the following example, requests that don’t include the `x-correlation-id` header receive a
generated UUID.

\- policyRef: name: correlation-id-override-flex config: header: "x-correlation-id"
generationExpression: "uuid()"

### Add a Prefix to the Generated ID

In the following example, requests that don’t include the `x-request-id` header receive a generated
UUID that begins with `REQ-`.

\- policyRef: name: correlation-id-override-flex config: header: "x-request-id"
generationExpression: "prefix(uuid(), 'REQ-')"

### Add a Suffix to the Generated ID

In the following example, requests that don’t include the `x-correlation-id` header receive a
generated UUID that ends with `-gw`.

\- policyRef: name: correlation-id-override-flex config: header: "x-correlation-id"
generationExpression: "suffix(uuid(), '-gw')"

### Remove the Hyphens from a UUID

In the following example, requests that don’t include the `x-request-id` header receive a generated
UUID without hyphens, with `REQ-` at the beginning.

\- policyRef: name: correlation-id-override-flex config: header: "x-request-id"
generationExpression: "prefix(replace(uuid(), '-', ''), 'REQ-')"

### Use a Timestamp

In the following example, requests that don’t include the `x-correlation-id` header receive an ID
made of `REQ-` and the current time in milliseconds.

\- policyRef: name: correlation-id-override-flex config: header: "x-correlation-id"
generationExpression: "concat('REQ-', timestamp())"

## See Also

- [Configuring a Correlation ID in Local Mode](https://docs.mulesoft.com/gateway/latest/local-correlation-id-config)

- [Configuring a Correlation ID in Connected Mode](https://docs.mulesoft.com/gateway/latest/conn-correlation-id-config)

- [Configuring a Correlation ID for Managed Omni Gateway](https://docs.mulesoft.com/gateway/latest/managed-correlation-id-config)

- [Inbound Policies Directory](https://docs.mulesoft.com/gateway/latest/policies-included-directory)

- [Header Injection Policy](https://docs.mulesoft.com/gateway/latest/policies-included-header-injection)

- [Tracing Policy](https://docs.mulesoft.com/gateway/latest/policies-included-tracing)
