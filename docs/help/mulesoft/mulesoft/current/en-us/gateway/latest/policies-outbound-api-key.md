---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 732a91cec946632baf8a3991b8077f19799e838ab20a67978464176139fafdab
title: Credential Injection API Key Policy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/policies-outbound-api-key.md
canonical_url: https://docs.mulesoft.com/gateway/latest/policies-outbound-api-key
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e8f670843e7eda0c84a1d9f4134384e826a468dab8637b4e79db89aba2928ea8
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
keywords: api key, client credentials, authentication, api gateway, flex gateway, gateway, policy
---

# Credential Injection API Key Policy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Policy Name</strong></p></td><td><p>Credential Injection API Key</p></td></tr><tr><td><p><strong>Summary</strong></p></td><td><p>Injects an API key or client credentials headers into outgoing requests</p></td></tr><tr><td><p><strong>Category</strong></p></td><td><p>Security</p></td></tr><tr><td><p><strong>First Omni Gateway version available</strong></p></td><td><p>v1.10.2</p></td></tr><tr><td><p><strong>Release Notes</strong></p></td><td><p><a href="https://docs.mulesoft.com/release-notes/gateway/policies/outbound-api-key-release-notes">Credential Injection API Key</a></p></td></tr><tr><td><p><strong>Returned Status Codes</strong></p></td><td><p>No return codes exist for this policy. Error codes are returned from the upstream service.</p></td></tr></tbody></table>

## Summary

The Credential Injection API Key policy injects authentication credentials into upstream requests to
authenticate with upstream services that require API key or client credential authentication. The
policy supports two authentication types:

- **API Key**: Injects an API key value into the `Authorization` header or a custom header.

- **Client ID and Secret**: Injects the client ID and client secret value into the `client_id` and
  `client_secret` headers or custom headers.

## Payload Handling

The Credential Injection API Key policy processes only requests. Responses pass through unchanged.

How the policy handles the request body depends on `authType` and `apiKeyType`:

- `clientCredentials`: The policy reads headers only and doesn’t buffer the request body.

- `apiKey` with `apiKeyType` set to `static` (the default): The policy reads headers only and
  doesn’t buffer the request body.

- `apiKey` with `apiKeyType` set to `expression`: The policy buffers the full request body only when
  the DataWeave expression in `apiKeySelector` can’t be resolved from attributes at runtime (for
  example, when the branch that’s taken references `payload`).

Buffered payloads count toward the Omni Gateway payload limit, which is 1 MB by default. To change
the limit on a self-managed Omni Gateway, set the `FLEX_DOWNSTREAM_CONNECTION_BUFFER_LIMIT_BYTES`
environment variable. In Connected Mode, you can also set **Global connection buffer limit** in
Runtime Manager. For more information, see
[Configure Global and Routing Settings in Runtime Manager](https://docs.mulesoft.com/gateway/latest/conn-env-variables#runtime-manager-global-routing).
For more information about the limit, see
[Omni Gateway Limits and Performance Metrics](https://docs.mulesoft.com/gateway/latest/review-prerequisites#limits).

To avoid buffering, use a static API key or an expression that references only `attributes`.

## Configure Policy Parameters

### Omni Gateway Local Mode

When you apply the policy via declarative configuration files, Refer to the following policy
definition and table of parameters:

\- policyRef: name: credential-injection-api-key-flex config: authType: <string> // REQUIRED
overwrite: <boolean> // REQUIRED, default: true headersToRemove: <array> // OPTIONAL # For API Key
authentication: apiKeyType: <string> // OPTIONAL when authType is "apiKey", default: static apiKey:
<string> // REQUIRED when apiKeyType is "static" apiKeySelector: <dataweave> // REQUIRED when
apiKeyType is "expression" customHeader: <string> // OPTIONAL when authType is "apiKey" # For Client
Credentials authentication: clientId: <string> // REQUIRED when authType is "clientCredentials"
clientSecret: <string> // REQUIRED when authType is "clientCredentials" customClientIdHeader:
<string> // OPTIONAL when authType is "clientCredentials" customClientSecretHeader: <string> //
OPTIONAL when authType is "clientCredentials"

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Required or Optional</th><th>Default Value</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><code>authType</code></p></div></div></td><td><div><div><p>Required</p></div></div></td><td><div><div><p><code>apiKey</code></p></div></div></td><td><div><div><p>Authentication type to inject, either <code>apiKey</code> or <code>clientCredentials</code>.</p></div></div></td></tr><tr><td><div><div><p><code>overwrite</code></p></div></div></td><td><div><div><p>Required</p></div></div></td><td><div><div><p><code>true</code></p></div></div></td><td><div><div><p>Overwrite authentication headers if present in the request.</p></div></div></td></tr><tr><td><div><div><p><code>headersToRemove</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p><code>[]</code></p></div></div></td><td><div><div><p>Names of request headers to remove before the policy injects credentials. Header names are case-insensitive. For <code>clientCredentials</code>, if you list either the client ID header or the client secret header, the policy injects both headers, even when <code>overwrite</code> is <code>false</code>.</p></div></div></td></tr><tr><td><div><div><p><code>apiKeyType</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p><code>static</code></p></div></div></td><td><div><div><p>How the policy gets the API key when <code>authType</code> is <code>apiKey</code>: <code>static</code> uses the value in <code>apiKey</code>, and <code>expression</code> resolves the value at runtime from <code>apiKeySelector</code>.</p></div></div></td></tr><tr><td><div><div><p><code>apiKey</code></p></div></div></td><td><div><div><p>Required when <code>apiKeyType</code> is <code>static</code>.</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>The static API key value to inject.</p></div></div></td></tr><tr><td><div><div><p><code>apiKeySelector</code></p></div></div></td><td><div><div><p>Required when <code>apiKeyType</code> is <code>expression</code>.</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>A DataWeave expression that resolves the API key at runtime. The expression can use <code>attributes</code> and <code>payload</code>. The expression must resolve to a non-empty string, and the policy trims leading and trailing whitespace from the result. For example: <code>#[attributes.headers['x-api-key']]</code>. The policy ignores this field unless <code>apiKeyType</code> is <code>expression</code>.</p></div></div></td></tr><tr><td><div><div><p><code>customHeader</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>Use a custom header name instead of <code>Authorization</code> for API key injection.</p></div></div></td></tr><tr><td><div><div><p><code>clientId</code></p></div></div></td><td><div><div><p>Required when <code>authType</code> is <code>clientCredentials</code>.</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>The client ID to inject.</p></div></div></td></tr><tr><td><div><div><p><code>clientSecret</code></p></div></div></td><td><div><div><p>Required when <code>authType</code> is <code>clientCredentials</code>.</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>The client secret to inject.</p></div></div></td></tr><tr><td><div><div><p><code>customClientIdHeader</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>Use a custom header instead of <code>client_id</code> for client ID injection.</p></div></div></td></tr><tr><td><div><div><p><code>customClientSecretHeader</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>Use a custom header instead of <code>client_secret</code> for client secret injection.</p></div></div></td></tr></tbody></table>

> [!NOTE] Anypoint API Manager shows the **Headers to remove**, **API Key Type**, and **API Key
> Expression** fields (`headersToRemove`, `apiKeyType`, and `apiKeySelector`) for every Omni Gateway
> version, but the policy ignores them in Omni Gateway 1.13.0 through 1.13.8 and 1.14.0 through
> 1.14.4. To use these fields, update Omni Gateway to the latest patch release of your version.

#### Resource Configuration Examples

- API Key:

  \- policyRef: name: credential-injection-api-key-flex config: authType: apiKey apiKey:
  my-secret-api-key overwrite: true

- API Key from a DataWeave expression:

  \- policyRef: name: credential-injection-api-key-flex config: authType: apiKey apiKeyType:
  expression apiKeySelector: "#\[attributes.headers\['x-api-key'\]\]" overwrite: true

- API Key with Custom Header:

  \- policyRef: name: credential-injection-api-key-flex config: authType: apiKey apiKey:
  my-secret-api-key customHeader: X-API-Key overwrite: false

- Client Credentials:

  \- policyRef: name: credential-injection-api-key-flex config: authType: clientCredentials
  clientId: my-client-id clientSecret: my-client-secret overwrite: true

- Client Credentials with Custom Headers:

  \- policyRef: name: credential-injection-api-key-flex config: authType: clientCredentials
  clientId: my-client-id clientSecret: my-client-secret customClientIdHeader: X-Client-ID
  customClientSecretHeader: X-Client-Secret overwrite: false

### Managed Omni Gateway and Omni Gateway Connected Mode

When you apply the policy from the UI, the following parameters are displayed:

<table><colgroup><col> <col></colgroup><thead><tr><th>Parameter</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>Authentication Type</strong></p></td><td><p>Type of authentication header to inject: <strong>API Key</strong> or <strong>Client ID and Secret</strong>.</p></td></tr><tr><td><p><strong>Overwrite headers</strong></p></td><td><p>Overwrite authentication headers if present in the request.</p></td></tr><tr><td><p><strong>Headers to remove</strong></p></td><td><p>Names of request headers to remove before the policy injects credentials. Header names are case-insensitive. For client credentials, if you list either the client ID header or the client secret header, the policy injects both headers, even when <strong>Overwrite headers</strong> is disabled.</p></td></tr><tr><td><p><strong>API Key Type</strong></p></td><td><p>How the policy gets the API key: <strong>Static</strong> or <strong>DataWeave Expression</strong>.</p></td></tr><tr><td><p><strong>API Key</strong></p></td><td><p>The static API key value to inject. Required when <strong>API Key Type</strong> is <strong>Static</strong>.</p></td></tr><tr><td><p><strong>API Key Expression</strong></p></td><td><p>A DataWeave expression that resolves the API key at runtime. Required when <strong>API Key Type</strong> is <strong>DataWeave Expression</strong>.</p></td></tr><tr><td><p><strong>Custom header</strong></p></td><td><p>Use a custom header instead of Authorization for API key injection.</p></td></tr><tr><td><p><strong>Client ID</strong></p></td><td><p>The client ID to inject.</p></td></tr><tr><td><p><strong>Client Secret</strong></p></td><td><p>The client secret to inject.</p></td></tr><tr><td><p><strong>Custom Client ID header</strong></p></td><td><p>Use a custom header instead of <code>client_id</code> for client ID injection.</p></td></tr><tr><td><p><strong>Custom Client secret header</strong></p></td><td><p>Use a custom header instead of <code>client_secret</code> for client secret injection.</p></td></tr></tbody></table>
