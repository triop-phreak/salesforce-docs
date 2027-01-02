---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c874a6e9ea383c069d833c9a4b238c407fe24c9bf30a30f90dda60d47e86c858
title: GraphQL Operation Limits Policy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/policies-included-graphql-operation-limits.md
canonical_url: https://docs.mulesoft.com/gateway/latest/policies-included-graphql-operation-limits
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6faa6894b0162d9c9374f252dbc02535519c95ad39c3fa9b478557b851ccfb1a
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
keywords: graphql, operation limits, api gateway, flex gateway, gateway, policy
---

# GraphQL Operation Limits Policy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Policy Name</strong></p></td><td><p>GraphQL Operation Limits</p></td></tr><tr><td><p><strong>Summary</strong></p></td><td><p>Limits GraphQL operation depth, aliases, root fields, and directives</p></td></tr><tr><td><p><strong>Category</strong></p></td><td><p>Security</p></td></tr><tr><td><p><strong>First Omni Gateway version available</strong></p></td><td><p>v1.13.0</p></td></tr><tr><td><p><strong>Release Notes</strong></p></td><td><p><a href="https://docs.mulesoft.com/release-notes/gateway/policies/graphql-operation-limits-release-notes">GraphQL Operation Limits</a></p></td></tr><tr><td><p><strong>Returned status codes</strong></p></td><td><p>400 - Operations that exceed a configured limit. The response follows the standard GraphQL error format and lists each violation. For example, <code>Query depth of 7 exceeds the maximum allowed depth of 5</code></p></td></tr></tbody></table>

## Summary

The GraphQL Operation Limits policy restricts the depth, aliases, root fields, and directives in
incoming requests. If an operation exceeds a limit, Omni Gateway returns a 400 error with a JSON
`errors` array detailing each violation.

Omni Gateway evaluates limits at parse time from the document text. Because fragment spreads don’t
expand, metrics reflect the written document instead of a fully expanded query plan that the gateway
builds at runtime.

For persisted queries, the gateway resolves the document without inline query text. The policy
bypasses these requests and allows them to pass to the upstream service.

If the parser can’t read the query, the policy logs a debug message and doesn’t block the request,
so upstream validation or other policies can still run.

## Payload Handling

The GraphQL Operation Limits policy processes only requests. Responses pass through unchanged.

How the policy reads the operation depends on the HTTP method:

- `GET` requests: The policy reads the `query` parameter from the query string. It doesn’t process
  the request body.

- `POST` requests: The policy buffers the full request body when the `Content-Type` header is
  `application/json` or `application/graphql`. Requests with other content types pass through
  without processing.

Buffered payloads count toward the Omni Gateway payload limit, which is 1 MB by default. To change
the limit on a self-managed Omni Gateway, set the `FLEX_DOWNSTREAM_CONNECTION_BUFFER_LIMIT_BYTES`
environment variable. In Connected Mode, you can also set **Global connection buffer limit** in
Runtime Manager. For more information, see
[Configure Global and Routing Settings in Runtime Manager](https://docs.mulesoft.com/gateway/latest/conn-env-variables#runtime-manager-global-routing).
For more information about the limit, see
[Omni Gateway Limits and Performance Metrics](https://docs.mulesoft.com/gateway/latest/review-prerequisites#limits).

The `maxDepth`, `maxAliases`, `maxRootFields`, and `maxDirectives` parameters limit the structure of
the GraphQL operation. They don’t limit the size of the payload.

## Configure Policy Parameters

### Omni Gateway Local Mode

When you apply the policy via declarative configuration files, Refer to the following policy
definition and table of parameters:

\- policyRef: name: graphql-operation-limits-flex config: maxDepth: <integer> // OPTIONAL, use -1 or
omit to disable maxAliases: <integer> // OPTIONAL, use -1 or omit to disable maxRootFields:
<integer> // OPTIONAL, use -1 or omit to disable maxDirectives: <integer> // OPTIONAL, use -1 or
omit to disable

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Required</th><th>Value</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><code>maxDepth</code></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Omit or set to <code>-1</code> to disable</p></div></div></td><td><div><div><p>Maximum depth of nested fields in a single document.</p></div></div></td></tr><tr><td><div><div><p><code>maxAliases</code></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Omit or set to <code>-1</code> to disable</p></div></div></td><td><div><div><p>Maximum number of field aliases.</p></div></div></td></tr><tr><td><div><div><p><code>maxRootFields</code></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Omit or set to <code>-1</code> to disable</p></div></div></td><td><div><div><p>Maximum number of top-level fields.</p></div></div></td></tr><tr><td><div><div><p><code>maxDirectives</code></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Omit or set to <code>-1</code> to disable</p></div></div></td><td><div><div><p>Maximum number of directives across the document.</p></div></div></td></tr></tbody></table>

#### Resource Configuration Example

This example caps depth and aliases while leaving root fields and directives unrestricted.

```yaml
- policyRef:
    name: graphql-operation-limits-flex
  config:
    maxDepth: 8
    maxAliases: 20
    maxRootFields: -1
    maxDirectives: -1
```

### Managed Omni Gateway and Omni Gateway Connected Mode

When you apply the policy from the UI, the following parameters are displayed:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Field</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><div><div><p>Maximum Depth</p></div></div></td><td><div><div><p>Deepest level of field nesting in a document. For example, <code>{ hero { name } }</code> has a depth of 2.</p></div></div></td><td><div><div><p>No</p></div></div></td></tr><tr><td><div><div><p>Maximum Aliases</p></div></div></td><td><div><div><p>Maximum number of field aliases in the document.</p></div></div></td><td><div><div><p>No</p></div></div></td></tr><tr><td><div><div><p>Maximum Root Fields</p></div></div></td><td><div><div><p>Maximum number of top-level fields that an operation can declare.</p></div></div></td><td><div><div><p>No</p></div></div></td></tr><tr><td><div><div><p>Maximum Directives</p></div></div></td><td><div><div><p>Maximum number of directives across the document.</p></div></div></td><td><div><div><p>No</p></div></div></td></tr></tbody></table>

## See Also

- [Inbound Policies Directory](https://docs.mulesoft.com/gateway/latest/policies-included-directory)

- [Securing Omni Gateway Instances with Policies](https://docs.mulesoft.com/gateway/latest/gateway-secure-apis)
