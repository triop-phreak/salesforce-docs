---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3527622538b5f71e689eeabbca423bdf87ca33bc2f18dc1103d9453e8891d560
title: OpenID Connect OAuth 2.0 Token Enforcement Policy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.9/policies-included-openid-token-enforcement.md
canonical_url: https://docs.mulesoft.com/gateway/1.9/policies-included-openid-token-enforcement
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fed65241cbeca51007138c90d409ee593b4f82022b43b401a8fd70b3fec48f4c
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.9"
latest: false
---
---
product: Omni Gateway
version: 1.9
keywords: open, id, oauth 2.0, token, enforcement, api gateway, flex gateway, gateway, policy
---

# OpenID Connect OAuth 2.0 Token Enforcement Policy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Policy Name</strong></p></td><td><p>OpenID Connect OAuth 2.0 Token Enforcement</p></td></tr><tr><td><p><strong>Summary</strong></p></td><td><p>Allows access only to authorized client applications</p></td></tr><tr><td><p><strong>Category</strong></p></td><td><p>Security</p></td></tr><tr><td><p><strong>First Flex Gateway version available</strong></p></td><td><p>v1.0.0</p></td></tr><tr><td rowspan="4"><p><strong>Returned Status Codes</strong></p></td><td><p>400 - Invalid token</p></td></tr><tr><td><p>401 - Unauthorized access or error when connecting to the authorization server</p></td></tr><tr><td><p>403 - Forbidden, invalid client application credentials</p></td></tr><tr><td><p>500 - Bad response from authorization server</p></td></tr></tbody></table>

## Summary

The OpenID Connect Access Token Enforcement policy restricts access to a protected resource to only
those HTTP requests that provide a valid Oauth2 token belonging to a client application with API
access. The policy does not generate tokens but only validates them.

This policy is available only to an organization that is configured to use the OpenID Connect
dynamic client registration as a
[client-management solution](https://docs.mulesoft.com/access-management/configure-client-management-openid-task).

## Configuring Policy Parameters

### Flex Gateway Local Mode

In Local Mode, you apply the policy to your API via declarative configuration files. Refer to the
following policy definition and table of parameters:

\- policyRef: name: openidconnect-access-token-enforcement-flex config: authenticationTimeout: <int>
// OPTIONAL, default: 10000 scopes: <string> // OPTIONAL, default: "" secureTrustStore: <bool> //
OPTIONAL, default: false scopeValidationCriteria: <string> // OPTIONAL, default: "AND"
exposeHeaders: <bool> // OPTIONAL, default: false skipClientIdValidation: <bool> // OPTIONAL,
default: true maxFederationExpirationTime: <int> // OPTIONAL, default: -1 maxCacheSize: <int> //
OPTIONAL, default: 1000

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Required or Optional</th><th>Default Value</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><code>authenticationTimeout</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>10000</p></div></div></td><td><div></div></td></tr><tr><td><div><div><p><code>scopes</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>An empty string</p></div></div></td><td><div><div><p>A space-separated list of supported scopes: <code>read</code> <code>write</code></p></div></div></td></tr><tr><td><div><div><p><code>secureTrustStore</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><div><div><p><code>scopeValidationCriteria</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>"AND"</p></div></div></td><td><div><div><p>Determines if the token must contain all defined scopes or just one</p></div></div></td></tr><tr><td><div><div><p><code>exposeHeaders</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div><div><p>In a proxy scenario, this specifies whether headers must be exposed in the request to the backend. User properties returned by the federation server are prefixed with 'X-AGW-' and sent as headers to the backend.</p></div><div><p>See <a href="#leveraging-TVE-information">Leveraging Token Validation Endpoint Information</a> for more information about this parameter.</p></div></div></td></tr><tr><td><div><div><p><code>skipClientIdValidation</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p><code>true</code></p></div></div></td><td><div><div><p>Skips the client application’s API contract validation. If <code>true</code>, Step 4 of the diagram in the <a href="#how-this-policy-works">How This Policy Works</a> section is skipped.</p></div></div></td></tr><tr><td><div><div><p><code>maxFederationExpirationTime</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>-1</p></div></div></td><td><div><div><p>Max Expiration time in seconds.</p></div><div><p>See <a href="#token-caching">Token Caching</a> for more information about this parameter.</p></div></div></td></tr><tr><td><div><div><p><code>maxCacheSize</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>1000</p></div></div></td><td><div><div><p>Amount of tokens to be cached.</p></div><div><p>See <a href="#token-caching">Token Caching</a> for more information about this parameter.</p></div></div></td></tr></tbody></table>

#### Resource Configuration Example

\- policyRef: name: openidconnect-access-token-enforcement-flex config: authenticationTimeout: 10000
scopes: read write secureTrustStore: false scopeValidationCriteria: OR exposeHeaders: true
skipClientIdValidation: false

### Managed Flex Gateway and Flex Gateway Connected Mode

When you apply the policy to your API instance from the UI, the following parameters are displayed:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Element</th><th>Description</th><th>Example</th></tr></thead><tbody><tr><td><p>Scopes</p></td><td><p>Displays a space-separated list of supported scopes.</p></td><td><p>READ, WRITE, READ and WRITE</p></td></tr><tr><td><p>Scope Validation Criteria</p></td><td><p>Determines if the token must contain all defined scopes or just one. The values are <code>Contains all scopes</code> and <code>Contains any scope</code>.</p></td><td><p>If the 'Contains all scopes' value is selected, the tokens with the scopes <code>READ</code> and <code>WRITE</code> are accepted. If the 'Contains any scopes' value is selected, the tokens with the scopes <code>READ, WRITE, and READ AND WRITE</code> are accepted.</p></td></tr><tr><td><p>Expose Headers</p></td><td><p>In a proxy scenario, specifies whether headers must be exposed in the request to the backend. User properties returned by the federation server are prefixed with 'X-AGW-' and sent as headers to the backend.</p></td><td></td></tr><tr><td><p>Skip Client Id Validation</p></td><td><p>Skips the client application’s API contract validation.</p></td><td><p>If selected, Step 4 of the diagram in the <a href="#how-this-policy-works">How This Policy Works</a> section is skipped.</p></td></tr><tr><td><p>Authentication request timeout</p></td><td><p>Sets the maximum time, in milliseconds, to wait for a response when authenticating with the Access Token validation endpoint.</p></td><td><p><code>10000</code></p></td></tr></tbody></table>

## How This Policy Works

The following diagram illustrates the OpenID Connect Access Token Enforcement policy workflow:

![A flowchart illustrating the process of a user engaging with an API via a PingFederate policy](/mulesoft/current/en-us/gateway/1.9/_images/open-id-policy-workflow.png)

As shown in the diagram:

1.  The user first sends an HTTP request to the API protected by the policy.

2.  The policy extracts the token from the request and sends it to the validation endpoint to verify
    the integrity of the token.

3.  The token validation endpoint returns token metadata, including the client ID of the client
    application.

4.  Using a local database updated with contracts previously obtained from Anypoint Platform, the
    policy verifies whether the client ID has access to the API.

5.  If all the validations are successfully completed, the request is allowed to reach the backend.

### Leveraging Token Validation Endpoint Information

When a token validation endpoint successfully validates a token, certain information, such as
configurable fields from OpenID Connect, are returned to the policy.

The following example illustrates the token validation response from the authorization server:

```text
{
    "uid":"john.doe",
    "mail":"john.doe@example.com"
    "token_type":"Bearer",
    "exp": 1516239022
    "alias" : ["Jhon", "Jhonny", "Mr Doe"],
    "address" : {
        "city": "london",
        "road": “abbey road"
    }
}
```

The fields returned by the OAuth provider are processed by the policy, propagated throughout the
flow, and finally exposed to the backend if the application requesting the access uses an HTTP
requester.

### Token Caching in Local Mode

After the system validates a token, that token is cached (by default), until it expires, thereby
improving the performance of the policy. In certain cases, such as in the case of revoked tokens,
you might want to minimize or even disable caching.

The validation endpoint sends multiple properties to the policy, including the expiration time of
the token. If the expiration information is not available, tokens are not cached.

To control the time taken to cache the tokens, before you attempt revalidating against the token
validation endpoint, configure the following parameter in your declarative configuration file:

- policyRef: name: openidconnect-access-token-enforcement-flex config: ...
  maxFederationExpirationTime: <expiration time in seconds>

Setting this property caches the token for the specified amount of time or until the tokens expire,
whichever occurs first. If you have enabled this property and the validation endpoint does not send
the expiration information, tokens are not cached.

To control the number of tokens that can be cached simultaneously, configure the following parameter
in your declarative configuration file.

- policyRef: name: openidconnect-access-token-enforcement-flex config: ... maxCacheSize: <amount of
  tokens to be cached; default value is 1.000; specify 0 to disable caching>

### Token Validation Endpoint Authentication

To complete validating the provided token, the policy sends a request to the validation endpoint.
The policy then obtains the credentials from the client provider configuration in access management,
per the Token Introspection Client section of the OAuth 2.0 Authorization Framework specification.
These credentials are sent in the request body, as specified in the
[Client Authentication section of the OAuth 2.0 Authorization Framework specification](https://datatracker.ietf.org/doc/html/rfc6749).

Other authentication methods for the token validation endpoint are currently not supported.

## Configuring the Expose Headers Option

If you configured the `Expose Headers` option in the policy and if the application (for example,
out-of-the-box proxies) uses the HTTP requester, the properties are redirected to the backend as
headers.

For each field, the original request to the protected resource is enriched with the HTTP headers
using the format: X-AGW- + <key>=<value>. For the example response from the previous section, the
following headers are added:

```text
X-AGW-uid=john.doe
X-AGW-mail=john.doe@example.com
X-AGW-token_type=Bearer
```

The propagated properties do not include the `scope`, and `exp` objects and arrays.

For further processing within the flow, the original unparsed response from the validation endpoint
is made available. The information is stored in an authentication object.

For example, if a `mail` field is returned to the policy, you can access the value of the field by
using the following DataWeave 2.0 expression:

`#[authentication.properties.userProperties.mail]`

You can obtain the client ID of the OAuth2 token by using the following DataWeave 2.0 expression:

`#[authentication.principal]`

## FAQs

**The OpenID Connect Access Token Enforcement policy does not appear in the list of policies to
apply to the API.**

If the policy does not appear in the policies list, ensure that you have configured the OpenID
client provider in Access Management. For information, see
[Configure OpenID Connect Client Management](https://docs.mulesoft.com/access-management/configure-client-management-openid-task).
If you are using [multiple IdPs](https://docs.mulesoft.com/api-manager/latest/configure-multiple-credential-providers),
verify that the OpenID connect client is properly configured in the API.

**Can I generate OAuth 2.0 tokens with the policy?**

No. The policy only validates the tokens.

**How are the OAuth tokens cached?**

OAuth 2.0 tokens are cached only in memory and are never written to disk.

**Can I configure the Rate-Limiting SLA policy after I configure the OpenID Connect Access Token
Enforcement policy?**

Yes, you can. Apply the Rate-Limiting SLA policy after the OpenID Connect Access Token Enforcement
policy and provide a `Client ID Expression` value using the following DataWeave 2.0 expression:

`#[authentication.principal]`

Because the identity of the requester is already validated by the OpenID Connect Access Token
Enforcement policy, you can leave the `Client Secret Expression` field empty.
