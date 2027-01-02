---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dbaeba6e75e2eb3e65a667324649781763fb4aa5f4b4d385dcd39bb0e5f879ef
title: OAuth 2.1 Token Broker Connect (Authorization Code) Policy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/policies-included-oauth-token-broker-connect.md
canonical_url: https://docs.mulesoft.com/gateway/latest/policies-included-oauth-token-broker-connect
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 610131eeb3033c8a484f53e13fcbe5c40a9cbfb7c675e63a2ad9847a61314bc1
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
keywords: oauth, token broker, authorization code, connect, mcp, login, policy
---

# OAuth 2.1 Token Broker Connect (Authorization Code) Policy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Policy Name</strong></p></td><td><p>OAuth 2.1 Token Broker Connect (Authorization Code)</p></td></tr><tr><td><p><strong>Summary</strong></p></td><td><p>Hosts the browser login and consent flow for connecting upstream accounts, and presents authorization-required responses in a format that MCP clients understand</p></td></tr><tr><td><p><strong>Category</strong></p></td><td><p>Security</p></td></tr><tr><td><p><strong>First Omni Gateway version available</strong></p></td><td><p>v1.15.0</p></td></tr><tr><td><p><strong>Release Notes</strong></p></td><td><p><a href="https://docs.mulesoft.com/release-notes/gateway/policies/oauth-token-broker-connect-release-notes">OAuth 2.1 Token Broker Connect (Authorization Code)</a></p></td></tr><tr><td rowspan="4"><p><strong>Returned Status Codes</strong></p></td><td><p>400 - The authorization link or login state is unknown, expired, or doesn’t match the browser. Also returned when the issuer from the upstream authorization server doesn’t match</p></td></tr><tr><td><p>403 - Authorization required, or the login failed or doesn’t match the user who made the request</p></td></tr><tr><td><p>502 - The identity provider or the upstream authorization server is unreachable or returned an unusable response, or the connection couldn’t be stored</p></td></tr><tr><td><p>503 - The upstream authorization server’s configuration isn’t available, or the policy configuration is invalid</p></td></tr></tbody></table>

## Summary

The OAuth 2.1 Token Broker Connect (Authorization Code) policy is the inbound half of the OAuth 2.1
Token Broker. It works together with the
[Credential Injection OAuth 2.1 Token Broker (Authorization Code) policy](https://docs.mulesoft.com/gateway/latest/policies-outbound-oauth-token-broker),
which adds each user’s own upstream token to outbound requests.

You apply this policy to two kinds of API instances, one per role:

- **`Endpoints` role: a single dedicated API instance** (for example, with the base path `/oauth2`)
  that hosts the connect flow. When a user hasn’t connected an upstream account yet, they open a
  link. The policy asks them to log in with your company identity provider, so Omni Gateway knows
  the person opening the link is the person who made the request. It then sends them to the upstream
  service to approve access, and stores the resulting connection securely.

- **`Framing` role: each MCP server API instance** that clients call. It presents the "authorization
  required" response in the format the client understands best. It needs no secrets.

When a user hasn’t connected an upstream account yet:

- MCP clients that support URL prompts receive a prompt that opens the connect page.

- Other MCP clients receive a tool result that contains the link and the text from the authorization
  message. After the user approves access, they retry the request.

- Other clients receive a `403` response with a JSON body containing `authorization_url` and
  `authorization_id`, and an `x-flex-authorization-url` header.

## Before You Begin

- Create the dedicated API instance that hosts the connect flow (for example, with the base path
  `/oauth2`) and decide its public address.

- Register Omni Gateway as a client at each upstream authorization server, with this redirect URI:
  `{endpointsUrl}/callback`.

- Register Omni Gateway as a client at your company identity provider, with this redirect URI:
  `{endpointsUrl}/login-callback`.

- To identify the user, apply a token validation policy, such as JWT Validation or Token
  Introspection, to each MCP server API instance.

- Apply the Credential Injection OAuth 2.1 Token Broker (Authorization Code) policy to each upstream
  service.

- If you run more than one Omni Gateway replica, configure shared storage (Redis) so all replicas
  see the same connections. Connections, authorization state, and client secrets are encrypted at
  rest.

## Recommended Policy Chain

Apply these policies in this order on each MCP server API instance:

1.  OAuth 2.1 Token Broker Connect (Authorization Code), with the role set to `Framing`

2.  Token validation, such as JWT Validation or Token Introspection, to identify the caller

3.  Header Removal, with Inbound Header Map set to `authorization`

4.  MCP Support

5.  MCP Schema Validation (strongly recommended)

6.  Credential Injection OAuth 2.1 Token Broker (Authorization Code), on the upstream service

For more about MCP Schema Validation, see [Use MCP Schema Validation](#use-mcp-schema-validation).
The dedicated API instance that hosts the connect flow needs only the Connect policy with the
`Endpoints` role.

### Use MCP Schema Validation

Set **Validate Tool Schema** to `true` and select the MCP server’s Exchange asset. Omni Gateway then
answers `tools/list`, `resources/list`, and `prompts/list` from the asset without requiring the user
to connect first. Users see the real tools before they authorize.

The first denied request is usually a `tools/call`. Clients that support URL prompts, such as Claude
Code and MCP Inspector, receive a native `-32042` response and prompt the user to connect.

Without MCP Schema Validation, Omni Gateway falls back to a synthetic `get_authorization_link` tool,
empty lists, and a mocked `initialize` response until the user authorizes. Clients that don’t
support URL prompts show a connection error on the first attempt.

### Prevent Token Passthrough

The user’s single sign-on (SSO) token must never reach the upstream service. Header Removal makes
the Credential Injection policy the only source of the upstream `Authorization` header. If your
clients send the token in another header, add that header to **Inbound Header Map** in the Header
Removal policy.

## Configuring Policy Parameters

### Omni Gateway Local Mode

The OAuth 2.1 Token Broker Connect (Authorization Code) policy isn’t supported in Local Mode.

### Managed Omni Gateway and Omni Gateway Connected Mode

When you apply the policy from the UI, the following parameters are displayed:

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Required or Optional</th><th>Default Value</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>Role</p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p><code>Both</code></p></div></div></td><td><div><div><p>Which part of the job this policy does. Use <code>Endpoints</code> on the dedicated instance that hosts the connect flow, or <code>Framing</code> on each MCP server instance. Use <code>Both</code> only for federation, which isn’t supported. The default is <code>Both</code>, so always set the role explicitly.</p></div></div></td></tr><tr><td><div><div><p>Endpoints URL</p></div></div></td><td><div><div><p>Required for <code>Framing</code></p></div></div></td><td><div></div></td><td><div><div><p>The full public address of the dedicated instance that hosts the connect flow, including its base path, for example <code>https://gateway.example/oauth2</code>. Use the same value on every instance.<br>On <code>Endpoints</code>, if you leave it empty, Omni Gateway uses the address of the API’s consumer endpoint. Set it explicitly when you use a custom domain name or a load balancer, or when the API has no consumer endpoint. Any load balancer must keep the path unchanged.<br>The policy is rejected if the address can’t be determined.</p></div></div></td></tr><tr><td><div><div><p>Browser login</p></div></div></td><td><div><div><p>Required for <code>Endpoints</code></p></div></div></td><td><div></div></td><td><div><div><p>How users prove who they are before connecting an account. The <code>Framing</code> role ignores this setting.</p></div></div></td></tr><tr><td><div><div><p>Browser login &gt; Mode</p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p><code>OIDC</code></p></div></div></td><td><div><div><p><code>OIDC</code> (OpenID Connect) logs the user in with your identity provider. <code>None</code> skips login and is for development only: anyone with the link can connect their account to someone else’s session.</p></div></div></td></tr><tr><td><div><div><p>Browser login &gt; Discovery URL</p></div></div></td><td><div><div><p>Required for <code>OIDC</code></p></div></div></td><td><div></div></td><td><div><div><p>Your identity provider’s OpenID Connect discovery document URL.</p></div></div></td></tr><tr><td><div><div><p>Browser login &gt; Token endpoint</p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div></div></td><td><div><div><p>Overrides the token endpoint found through discovery. Set it when the endpoint isn’t on the same host as the discovery document.</p></div></div></td></tr><tr><td><div><div><p>Browser login &gt; JWKS URI</p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div></div></td><td><div><div><p>Overrides the JSON Web Key Set (JWKS) address found through discovery. Set it when the address isn’t on the same host as the discovery document.</p></div></div></td></tr><tr><td><div><div><p>Browser login &gt; Authorization endpoint</p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div></div></td><td><div><div><p>The address browsers use to reach the identity provider, if it differs from the address Omni Gateway uses.</p></div></div></td></tr><tr><td><div><div><p>Browser login &gt; Client ID</p></div></div></td><td><div><div><p>Required for <code>OIDC</code></p></div></div></td><td><div></div></td><td><div><div><p>The client ID of Omni Gateway at your identity provider.</p></div></div></td></tr><tr><td><div><div><p>Browser login &gt; Client secret</p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div></div></td><td><div><div><p>The client secret of Omni Gateway at your identity provider.</p></div></div></td></tr><tr><td><div><div><p>Browser login &gt; Scopes</p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p><code>openid</code></p></div></div></td><td><div><div><p>The scopes requested at your identity provider. Add <code>profile</code> or <code>email</code> if your identity mapping needs them.</p></div></div></td></tr><tr><td><div><div><p>Browser login &gt; Identity &gt; Preset</p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p><code>OIDC</code></p></div></div></td><td><div><div><p>How Omni Gateway identifies the user from the login: <code>OIDC</code>, <code>Entra</code>, <code>Okta</code>, or <code>Custom</code>. It must produce the same user ID and issuer as the Credential Injection policy’s <strong>Subject expression</strong> and <strong>Issuer expression</strong>.</p></div></div></td></tr><tr><td><div><div><p>Browser login &gt; Identity &gt; Subject expression</p></div></div></td><td><div><div><p>Required for <code>Custom</code></p></div></div></td><td><div></div></td><td><div><div><p>A DataWeave expression that returns the user’s unique ID.</p></div></div></td></tr><tr><td><div><div><p>Browser login &gt; Identity &gt; Issuer expression</p></div></div></td><td><div><div><p>Required for <code>Custom</code></p></div></div></td><td><div></div></td><td><div><div><p>A DataWeave expression that returns the user’s issuer.</p></div></div></td></tr><tr><td><div><div><p>Authorization message</p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>Authorization required. Open this link in your browser, approve access, then retry:</p></div></div></td><td><div><div><p>The text shown with the connect link.</p></div></div></td></tr></tbody></table>

## How This Policy Works

This diagram shows the two API instances and the services they connect to.

MCP client ──► MCP server API instance (Connect: Framing) │ Credential Injection policy on the
upstream service ▼ Upstream service (for example, GitHub)

User's browser ──► Dedicated API instance, for example /oauth2 (Connect: Endpoints) ├─ /authorize
starts the flow ├─ /login-callback returns from your identity provider └─ /callback returns from the
upstream authorization server

1.  A client calls an MCP server API instance. Your authentication policy identifies the user, and
    the Credential Injection policy looks for that user’s connection to the upstream service.

2.  If there’s no connection, the request isn’t forwarded. The `Framing` instance answers with a
    link to the `/authorize` page of the dedicated instance.

3.  The user opens the link, logs in with your identity provider, and approves access at the
    upstream service.

4.  Omni Gateway stores the connection. The user retries the request, and it succeeds.

### Browser Login

The user who logs in at the identity provider must be the same user who made the original request.
Otherwise, Omni Gateway rejects the callback with a `403` response.

### Addresses

Omni Gateway builds these addresses from the **Endpoints URL**. These examples use
`https://gateway.example/oauth2`:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Purpose</th><th>Address</th><th>Example</th></tr></thead><tbody><tr><td><div><div><p>Link users open</p></div></div></td><td><div><div><p><code>{endpointsUrl}/authorize</code></p></div></div></td><td><div><div><p><code>https://gateway.example/oauth2/authorize</code></p></div></div></td></tr><tr><td><div><div><p>Return from the upstream service</p></div></div></td><td><div><div><p><code>{endpointsUrl}/callback</code></p></div></div></td><td><div><div><p><code>https://gateway.example/oauth2/callback</code></p></div></div></td></tr><tr><td><div><div><p>Return from your company identity provider</p></div></div></td><td><div><div><p><code>{endpointsUrl}/login-callback</code></p></div></div></td><td><div><div><p><code>https://gateway.example/oauth2/login-callback</code></p></div></div></td></tr></tbody></table>

Register the last two addresses exactly as shown at the upstream authorization server and at your
company identity provider. If the address that users' browsers reach differs from the **Endpoints
URL**, login fails when the browser returns to Omni Gateway.

### Limitations

- Browsers keep the login cookies only over HTTPS (or `localhost`), so use an `https` address for
  the **Endpoints URL**. The policy logs a warning when the address is plain `http` to another host.

- A proxy or load balancer in front of Omni Gateway must keep the path unchanged: the path in the
  **Endpoints URL** is both matched and published. Changing only the host, port, or scheme doesn’t
  affect the policy.

- Federation isn’t supported. Federation is a single instance that aggregates several upstream
  servers, and it’s the use case for the `Both` role. Federation with per-user brokered upstreams
  fails.

- The policy defaults to the `Both` role, so always set the role explicitly to `Endpoints` or
  `Framing`.

- This policy isn’t supported with On-Behalf-Of upstreams.

- When the upstream rejects a user’s token, clients receive a standard HTTP response (`503` or
  `403`) instead of an MCP message. Some MCP clients show this as a connection error on the first
  attempt and show the connect link only when they retry.

- Connections are tied to the identity Omni Gateway sees. If users log in with different identities
  in different places, make sure the identity settings produce the same values.

## Example Configurations

These examples show common configuration patterns for the OAuth 2.1 Token Broker Connect
(Authorization Code) policy.

### Dedicated Instance That Hosts the Connect Flow

Apply this configuration to the dedicated API instance, for example with the base path `/oauth2`.

<table><colgroup><col> <col></colgroup><thead><tr><th>Parameter</th><th>Value</th></tr></thead><tbody><tr><td><div><div><p>Role</p></div></div></td><td><div><div><p><code>Endpoints</code></p></div></div></td></tr><tr><td><div><div><p>Endpoints URL</p></div></div></td><td><div><div><p><code>https://gateway.example/oauth2</code></p></div></div></td></tr><tr><td><div><div><p>Browser login &gt; Mode</p></div></div></td><td><div><div><p><code>OIDC</code></p></div></div></td></tr><tr><td><div><div><p>Browser login &gt; Discovery URL</p></div></div></td><td><div><div><p><code>https://login.example.com/.well-known/openid-configuration</code></p></div></div></td></tr><tr><td><div><div><p>Browser login &gt; Client ID</p></div></div></td><td><div><div><p><code>omni-gateway-browser</code></p></div></div></td></tr><tr><td><div><div><p>Browser login &gt; Client secret</p></div></div></td><td><div><div><p>Your client secret</p></div></div></td></tr></tbody></table>

### MCP Server Instance

Apply this configuration to each MCP server API instance. It needs no secrets.

<table><colgroup><col> <col></colgroup><thead><tr><th>Parameter</th><th>Value</th></tr></thead><tbody><tr><td><div><div><p>Role</p></div></div></td><td><div><div><p><code>Framing</code></p></div></div></td></tr><tr><td><div><div><p>Endpoints URL</p></div></div></td><td><div><div><p><code>https://gateway.example/oauth2</code></p></div></div></td></tr></tbody></table>

### Identity Provider with a Preset

Use this configuration on the dedicated instance when your identity provider is Microsoft Entra ID.
With Entra, the Credential Injection policy’s **Subject expression** must read the `oid` claim so
both policies produce the same user ID.

<table><colgroup><col> <col></colgroup><thead><tr><th>Parameter</th><th>Value</th></tr></thead><tbody><tr><td><div><div><p>Role</p></div></div></td><td><div><div><p><code>Endpoints</code></p></div></div></td></tr><tr><td><div><div><p>Endpoints URL</p></div></div></td><td><div><div><p><code>https://gateway.example/oauth2</code></p></div></div></td></tr><tr><td><div><div><p>Browser login &gt; Discovery URL</p></div></div></td><td><div><div><p><code>https://login.microsoftonline.com/&lt;tenant-id&gt;/v2.0/.well-known/openid-configuration</code></p></div></div></td></tr><tr><td><div><div><p>Browser login &gt; Client ID</p></div></div></td><td><div><div><p><code>omni-gateway-browser</code></p></div></div></td></tr><tr><td><div><div><p>Browser login &gt; Client secret</p></div></div></td><td><div><div><p>Your client secret</p></div></div></td></tr><tr><td><div><div><p>Browser login &gt; Identity &gt; Preset</p></div></div></td><td><div><div><p><code>Entra</code></p></div></div></td></tr></tbody></table>

## See Also

- [Credential Injection OAuth 2.1 Token Broker (Authorization Code) Policy](https://docs.mulesoft.com/gateway/latest/policies-outbound-oauth-token-broker)

- [JWT Validation Policy](https://docs.mulesoft.com/gateway/latest/policies-included-jwt-validation)

- [OAuth 2.0 Token Introspection Policy](https://docs.mulesoft.com/gateway/latest/policies-included-oauth-token-introspection)

- [Header Removal Policy](https://docs.mulesoft.com/gateway/latest/policies-included-header-removal)

- [MCP Support Policy](https://docs.mulesoft.com/gateway/latest/policies-included-mcp-support)

- [MCP Schema Validation Policy](https://docs.mulesoft.com/gateway/latest/policies-included-mcp-schema-validation)

- [OAuth 2.0 Protected Resource Metadata Policy](https://docs.mulesoft.com/gateway/latest/policies-included-oauth-protected-resource-metadata)
