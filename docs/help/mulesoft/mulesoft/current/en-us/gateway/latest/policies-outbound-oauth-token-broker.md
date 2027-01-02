---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a0989d58352f95f8f0f532ba0d2f67ab52d187173746108b892ea0b22934a07a
title: Credential Injection OAuth 2.1 Token Broker (Authorization Code) Policy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/policies-outbound-oauth-token-broker.md
canonical_url: https://docs.mulesoft.com/gateway/latest/policies-outbound-oauth-token-broker
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ad59b718c42f6294589d262aee37dbe286b2b5e2423d70645c00836b980bc7a8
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
keywords: oauth, token broker, authorization code, credential injection, mcp, outbound, policy
---

# Credential Injection OAuth 2.1 Token Broker (Authorization Code) Policy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Policy Name</strong></p></td><td><p>Credential Injection OAuth 2.1 Token Broker (Authorization Code)</p></td></tr><tr><td><p><strong>Summary</strong></p></td><td><p>Adds each user’s own upstream access token to outbound requests, and returns a link to connect their account when no token is available</p></td></tr><tr><td><p><strong>Category</strong></p></td><td><p>Security</p></td></tr><tr><td><p><strong>First Omni Gateway version available</strong></p></td><td><p>v1.15.0</p></td></tr><tr><td><p><strong>Release Notes</strong></p></td><td><p><a href="https://docs.mulesoft.com/release-notes/gateway/policies/outbound-oauth-token-broker-release-notes">Credential Injection OAuth 2.1 Token Broker (Authorization Code)</a></p></td></tr><tr><td rowspan="4"><p><strong>Returned Status Codes</strong></p></td><td><p>401 - Omni Gateway can’t identify the caller</p></td></tr><tr><td><p>403 - The user hasn’t connected the upstream service, or the connection can’t be refreshed</p></td></tr><tr><td><p>502 - The upstream authorization server rejected a token refresh, or the upstream rejected a token that was just issued</p></td></tr><tr><td><p>503 - The connection store or the upstream authorization server is unavailable, or the upstream rejected a token that the next request refreshes</p></td></tr></tbody></table>

## Summary

The Credential Injection OAuth 2.1 Token Broker (Authorization Code) policy calls an upstream
service on behalf of each individual user, using that user’s own account and permissions instead of
a shared credential. For example, a GitHub MCP server acts as the person who is making the request.

Each user connects their account on the upstream service once, through a standard browser login and
consent screen. From then on, Omni Gateway adds that user’s access token to every request, refreshes
the token when it expires, and asks the user to reconnect if access is revoked. Your clients never
see or manage the upstream tokens.

Apply this policy to the outbound side of each upstream service. It works together with the
[OAuth 2.1 Token Broker Connect (Authorization Code) policy](https://docs.mulesoft.com/gateway/latest/policies-included-oauth-token-broker-connect),
which runs the browser login and consent flow.

## Before You Begin

- Register Omni Gateway as a client at each upstream authorization server. Use this redirect URI:
  `{endpointsUrl}/callback`, where `endpointsUrl` comes from the Connect policy configuration.

- To identify the user, apply a token validation policy, such as JWT Validation or Token
  Introspection, before this policy.

- To keep the user’s single sign-on (SSO) token from reaching the upstream service, apply Header
  Removal with Inbound Header Map set to `authorization`.

- Apply the OAuth 2.1 Token Broker Connect policy to a dedicated API instance (`Endpoints` role) and
  to each MCP server API instance (`Framing` role).

- If you run more than one Omni Gateway replica, configure shared storage (Redis) so all replicas
  see the same connections. Connections, authorization state, and client secrets are encrypted at
  rest.

For the full policy order, see
[Recommended Policy Chain](https://docs.mulesoft.com/gateway/latest/policies-included-oauth-token-broker-connect#recommended-policy-chain).

## Configuring Policy Parameters

### Omni Gateway Local Mode

The Credential Injection OAuth 2.1 Token Broker (Authorization Code) policy isn’t supported in Local
Mode.

### Managed Omni Gateway and Omni Gateway Connected Mode

When you apply the policy from the UI, the following parameters are displayed:

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Required or Optional</th><th>Default Value</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>Subject expression</p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>The <code>sub</code> claim of the validated JWT</p></div></div></td><td><div><div><p>A DataWeave expression that returns the caller’s unique ID. Set it if you authenticate another way, such as token introspection. It must produce the same value as the Connect policy’s <strong>Identity</strong> setting.</p></div></div></td></tr><tr><td><div><div><p>Issuer expression</p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>The <code>iss</code> claim of the validated JWT</p></div></div></td><td><div><div><p>A DataWeave expression, or a fixed text value, that returns the caller’s issuer. It must produce the same value as the Connect policy’s <strong>Identity</strong> setting.</p></div></div></td></tr><tr><td><div><div><p>AS issuer</p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div></div></td><td><div><div><p>The upstream authorization server’s issuer identifier. When set, the authorization response must include a matching <code>iss</code> parameter. Omni Gateway rejects a missing or different value with a <code>400</code> response. Set it only if the authorization server sends an issuer in its response.</p></div></div></td></tr><tr><td><div><div><p>Authorization endpoint</p></div></div></td><td><div><div><p>Required</p></div></div></td><td><div></div></td><td><div><div><p>The upstream authorization server’s authorization URL. Users' browsers are sent here to log in and approve access. Omni Gateway never calls it.</p></div></div></td></tr><tr><td><div><div><p>Token endpoint</p></div></div></td><td><div><div><p>Required</p></div></div></td><td><div></div></td><td><div><div><p>The upstream authorization server’s token URL, used to exchange authorization codes and refresh tokens.</p></div></div></td></tr><tr><td><div><div><p>Client ID</p></div></div></td><td><div><div><p>Required</p></div></div></td><td><div></div></td><td><div><div><p>The client ID of Omni Gateway at the upstream authorization server.</p></div></div></td></tr><tr><td><div><div><p>Client secret</p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div></div></td><td><div><div><p>The client secret of Omni Gateway at the upstream authorization server. Leave empty for a public client that uses Proof Key for Code Exchange (PKCE).</p></div></div></td></tr><tr><td><div><div><p>Scopes</p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div></div></td><td><div><div><p>The scopes to request at the upstream authorization server.</p></div></div></td></tr><tr><td><div><div><p>Additional authorization parameters</p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div></div></td><td><div><div><p>Extra name and value parameters added to the authorization request, such as <code>resource</code> or <code>audience</code>.</p></div></div></td></tr></tbody></table>

## How This Policy Works

An authentication policy earlier in the chain, such as JWT Validation, identifies the user. The
policy then handles each request as follows:

1.  If the user has connected the upstream service, the policy adds the user’s token to the request
    and forwards it. If the token is about to expire, the policy refreshes it first.

2.  If the user hasn’t connected the upstream service, the policy doesn’t call the upstream. It
    returns a response with a link that the user opens to connect their account.

3.  If the upstream later rejects the token, for example because the user revoked access, the policy
    discards the connection. On the next attempt, the user gets a new link to connect.

### Responses Returned to Clients

<table><colgroup><col> <col></colgroup><thead><tr><th>Situation</th><th>Response</th></tr></thead><tbody><tr><td><div><div><p>The user has connected the upstream service</p></div></div></td><td><div><div><p>The request goes through with the user’s token.</p></div></div></td></tr><tr><td><div><div><p>The user hasn’t connected the upstream service</p></div></div></td><td><div><div><p><code>403</code> with a link to connect. When the Connect policy (<code>Framing</code> role) is applied to the API instance, MCP clients receive the link in a format that they understand.</p></div></div></td></tr><tr><td><div><div><p>Omni Gateway can’t identify the caller</p></div></div></td><td><div><div><p><code>401</code></p></div></div></td></tr><tr><td><div><div><p>The connection store is temporarily unavailable</p></div></div></td><td><div><div><p><code>503</code>. The request is never forwarded without the user’s token.</p></div></div></td></tr><tr><td><div><div><p>The token couldn’t be refreshed and the upstream authorization server is unreachable</p></div></div></td><td><div><div><p><code>503</code></p></div></div></td></tr><tr><td><div><div><p>The token couldn’t be refreshed and the upstream authorization server rejected the request</p></div></div></td><td><div><div><p><code>502</code></p></div></div></td></tr><tr><td><div><div><p>The upstream rejected the user’s token and the next request refreshes it</p></div></div></td><td><div><div><p><code>503</code> with a <code>Retry-After</code> header. The client should retry.</p></div></div></td></tr><tr><td><div><div><p>The upstream rejected the user’s token and a refresh can’t help</p></div></div></td><td><div><div><p><code>403</code> with a new link to connect.</p></div></div></td></tr><tr><td><div><div><p>The upstream rejected a token that was just issued</p></div></div></td><td><div><div><p><code>502</code></p></div></div></td></tr></tbody></table>

Omni Gateway never passes the upstream’s own `WWW-Authenticate` challenge to the client, because the
client can’t act on it. Other upstream errors, such as `403` or `500`, pass through unchanged.

### Limitations

- When the upstream rejects a token, the policy answers with a standard HTTP response (`503` or
  `403`) instead of an MCP message. Some MCP clients show this as a connection error on the first
  attempt and show the connect link only when they retry.

- Connections are tied to the identity Omni Gateway sees. If users log in with different identities
  in different places, make sure the identity settings produce the same values.

- Federation isn’t supported. Federation with per-user brokered upstreams fails.

- This policy isn’t supported with On-Behalf-Of upstreams.

## Example Configurations

These examples show common configuration patterns for the Credential Injection OAuth 2.1 Token
Broker (Authorization Code) policy.

### Public Client with PKCE

Use this configuration when Omni Gateway is registered as a public client at the upstream
authorization server. The caller is identified by the default JWT claims.

<table><colgroup><col> <col></colgroup><thead><tr><th>Parameter</th><th>Value</th></tr></thead><tbody><tr><td><div><div><p>Authorization endpoint</p></div></div></td><td><div><div><p><code>https://github.com/login/oauth/authorize</code></p></div></div></td></tr><tr><td><div><div><p>Token endpoint</p></div></div></td><td><div><div><p><code>https://github.com/login/oauth/access_token</code></p></div></div></td></tr><tr><td><div><div><p>Client ID</p></div></div></td><td><div><div><p><code>omni-gateway-github</code></p></div></div></td></tr><tr><td><div><div><p>Scopes</p></div></div></td><td><div><div><p><code>repo</code>, <code>read:user</code></p></div></div></td></tr></tbody></table>

### Confidential Client with Token Introspection

Use this configuration when the caller is authenticated with token introspection instead of JWT
validation, so the policy can’t read the `sub` claim of a validated JWT. The subject expression
reads the user ID from the authentication context, and the issuer expression is a fixed value.

<table><colgroup><col> <col></colgroup><thead><tr><th>Parameter</th><th>Value</th></tr></thead><tbody><tr><td><div><div><p>Authorization endpoint</p></div></div></td><td><div><div><p><code>https://auth.example.com/oauth2/authorize</code></p></div></div></td></tr><tr><td><div><div><p>Token endpoint</p></div></div></td><td><div><div><p><code>https://auth.example.com/oauth2/token</code></p></div></div></td></tr><tr><td><div><div><p>Client ID</p></div></div></td><td><div><div><p><code>omni-gateway</code></p></div></div></td></tr><tr><td><div><div><p>Client secret</p></div></div></td><td><div><div><p>Your client secret</p></div></div></td></tr><tr><td><div><div><p>AS issuer</p></div></div></td><td><div><div><p><code>https://auth.example.com</code></p></div></div></td></tr><tr><td><div><div><p>Scopes</p></div></div></td><td><div><div><p><code>openid</code>, <code>offline_access</code></p></div></div></td></tr><tr><td><div><div><p>Additional authorization parameters</p></div></div></td><td><div><div><p>Name: <code>audience</code>, Value: <code>https://api.example.com</code></p></div></div></td></tr><tr><td><div><div><p>Subject expression</p></div></div></td><td><div><div><p>A DataWeave expression that returns the user ID, matching the Connect policy’s <strong>Identity</strong> setting</p></div></div></td></tr><tr><td><div><div><p>Issuer expression</p></div></div></td><td><div><div><p><code>https://login.example.com</code></p></div></div></td></tr></tbody></table>

## See Also

- [OAuth 2.1 Token Broker Connect (Authorization Code) Policy](https://docs.mulesoft.com/gateway/latest/policies-included-oauth-token-broker-connect)

- [Outbound Policies Directory](https://docs.mulesoft.com/gateway/latest/policies-outbound-directory)

- [OAuth 2.0 Token Introspection Policy](https://docs.mulesoft.com/gateway/latest/policies-included-oauth-token-introspection)
