---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 726a4ce05c71a51df92803ffaf81676c587a426072198ed3a477674d819bc5af
title: OpenID Connect OAuth 2.0 Token Enforcement Policy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-gateway/policies-included-openid-token-enforcement.md
canonical_url: https://docs.mulesoft.com/mule-gateway/policies-included-openid-token-enforcement
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c1ca2dcb4dad52d7a995d3c422524082b6698d24e09c2eeacabb28db9074b1ed
description: MuleSoft Documentation Site
products:
  - Mule Gateway
latest: true
---
---
product: Mule Gateway
keywords: open, id, oauth 2.0, token, enforcement, api gateway, mule gateway, gateway, policy
---

# OpenID Connect OAuth 2.0 Token Enforcement Policy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Policy Name</strong></p></td><td><p>OpenID Connect OAuth 2.0 Token Enforcement</p></td></tr><tr><td><p><strong>Summary</strong></p></td><td><p>Allows access only to authorized client applications</p></td></tr><tr><td><p><strong>Category</strong></p></td><td><p>Security</p></td></tr><tr><td><p><strong>First Mule version available</strong></p></td><td><p>v4.1.1</p></td></tr><tr><td rowspan="4"><p><strong>Returned Status Codes</strong></p></td><td><p>400 - Invalid token</p></td></tr><tr><td><p>401 - Unauthorized access or error when connecting to the authorization server</p></td></tr><tr><td><p>403 - Forbidden, invalid client application credentials</p></td></tr><tr><td><p>500 - Bad response from authorization server; or WSDL SOAP Fault error (Mule only).</p></td></tr></tbody></table>

## Summary

The OpenID Connect Access Token Enforcement policy restricts access to a protected resource to only
those HTTP requests that provide a valid Oauth2 token belonging to a client application with API
access. The policy does not generate tokens but only validates them.

This policy is available only to an organization that is configured to use the OpenID Connect
dynamic client registration as a
[client-management solution](https://docs.mulesoft.com/access-management/configure-client-management-openid-task).

## Configuring Policy Parameters

### Mule Gateway

When you apply the policy to your API from the UI, these parameters are displayed:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Element</th><th>Description</th><th>Example</th></tr></thead><tbody><tr><td><p>Scopes</p></td><td><p>Displays a space-separated list of supported scopes.</p></td><td><p>READ, WRITE, READ and WRITE</p></td></tr><tr><td><p>Scope Validation Criteria</p></td><td><p>Determines if the token must contain all defined scopes or just one. The values are <strong>Contains all scopes</strong> and <strong>Contains any scope</strong>.</p><p>For <strong>Contains all scopes</strong>, the policy only accepts tokens with both the <code>READ</code> and <code>WRITE</code> scopes. For <strong>Contains any scopes</strong>, the policy accepts tokens with at least one scope. If no scopes are defined for the <strong>Scopes</strong> parameter, the policy doesn’t validate scopes regardless of what you select for <strong>Scope Validation Criteria</strong>.</p></td><td></td></tr><tr><td><p>Validate TLS Certificate (Mule only)</p></td><td><p>Enables third-party authentication server TLS validation.</p></td><td><p>If selected, the communication with the token validation endpoint uses the TLS protocol.</p></td></tr><tr><td><p>Expose Headers</p></td><td><p>In a proxy scenario, specifies whether headers must be exposed in the request to the backend. User properties returned by the federation server are prefixed with 'X-AGW-' and sent as headers to the backend.</p></td><td><p>See <a href="#leveraging-TVE-information">Leveraging Token Validation Endpoint Information for Mule Applications</a> for more information about this element.</p></td></tr><tr><td><p>Skip Client Id Validation</p></td><td><p>Skips the client application’s API contract validation.</p></td><td><p>If selected, Step 4 of the diagram in the <a href="#how-this-policy-works">How This Policy Works</a> section is skipped.</p></td></tr><tr><td><p>Authentication request timeout</p></td><td><p>Sets the maximum time, in milliseconds, to wait for a response when authenticating with the Access Token validation endpoint.</p></td><td><p><code>10000</code></p></td></tr></tbody></table>

## How This Policy Works

The following diagram illustrates the OpenID Connect Access Token Enforcement policy workflow:

![A flowchart illustrating the process of a user engaging with an API via an OpenID Connect policy](/mulesoft/current/en-us/mule-gateway/_images/open-id-policy-workflow.png)

As shown in the diagram:

1.  The user first sends an HTTP request to the API protected by the policy.

2.  The policy extracts the token from the request and sends it to the validation endpoint to verify
    the integrity of the token.

3.  The token validation endpoint returns token metadata, including the client ID of the client
    application.

4.  Using a local database updated with contracts previously obtained from Anypoint Platform, the
    policy verifies whether the client ID has access to the API.

5.  If all the validations are successfully completed, the request is allowed to reach the backend.

### Leveraging Token Validation Endpoint Information for Mule Applications

When a token validation endpoint successfully validates a token, certain information, such as
configurable fields from OpenID Connect, are returned to the policy.

The following example illustrates the token validation response from the authorization server:

```text
---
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
---
```

The fields returned by the OAuth provider are processed by the policy, propagated throughout the
Mule flow, and finally exposed to the backend if the application requesting the access uses an HTTP
requester.

### Token Caching

After the system validates a token, that token is cached (by default), until it expires, thereby
improving the performance of the policy. In certain cases, such as in the case of revoked tokens,
you might want to minimize or even disable caching.

The validation endpoint sends multiple properties to the policy, including the expiration time of
the token. If the expiration information is not available, tokens are not cached.

To control the time taken to cache the tokens, before you attempt revalidating against the token
validation endpoint, specify the following property when starting Mule runtime engine:

`anypoint.platform.max_federation_expiration_time=<expiration time in seconds>`

Alternatively, you can specify this parameter in the `wrapper.conf` file.

Setting this property caches the token for the specified amount of time or until the tokens expire,
whichever occurs first. If you have enabled this property and the validation endpoint does not send
the expiration information, tokens are not cached.

To control the number of tokens that can be cached simultaneously, specify the following property
when starting Mule runtime engine:

`anypoint.platform.openid_connect_cache_max_size=<amount of tokens to be cached; default value is 10.000; specify 0 to disable caching>`

Alternatively, you can specify this parameter in the `wrapper.conf` file.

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
---
X-AGW-uid=john.doe
X-AGW-mail=john.doe@example.com
X-AGW-token_type=Bearer
---
```

The propagated properties do not include the `scope`, and `exp` objects and arrays.

For further processing within the flow, the original unparsed response from the validation endpoint
is made available. The information is stored in an authentication object.

For example, if a `mail` field is returned to the policy, you can access the value of the field by
using the following DataWeave 2.0 expression:

`#[authentication.properties.userProperties.mail]`

You can obtain the client ID of the OAuth2 token by using the following DataWeave 2.0 expression:

`#[authentication.principal]`

## Communicating with the Token Validation Endpoint Using a Proxy

You can enable the OpenID Connect OAuth 2.0 Token Enforcement policy to use the gateway proxy
settings by specify the following property when starting Mule runtime engine:

`anypoint.platform.external_authentication_provider_enable_proxy_settings=<true|false(default)>`

When you enable this property, the policy uses the Mule proxy settings, if you have specified the
following parameters:

- `anypoint.platform.proxy_host=localhost`

- `anypoint.platform.proxy_port=8080`

## FAQs

**The OpenID Connect Access Token Enforcement policy does not appear in the list of policies to
apply to the API.**

If the policy does not appear in the policies list, ensure that you have configured the OpenID
client provider in Access Management. For information, see
[Configure OpenID Connect Client Management](https://docs.mulesoft.com/access-management/configure-client-management-openid-task).
If you are using
[multiple client providers](https://docs.mulesoft.com/api-manager/latest/configure-multiple-credential-providers), verify
that the OpenID connect client is properly configured in the API.

**Can I generate OAuth 2.0 tokens with the policy?**

No. The policy only validates the tokens.

**What should I do if the Mule OAuth provider validation endpoint is rejecting the requests sent by
the policy?**

See the validation endpoint documentation provided by the OpenID connect server and verify whether
the authentication method described in the
[Token Validation Endpoint Authentication](#token-validation-endpoint-authentication) section is
supported.

**How does the policy manage the credentials to communicate with the validation endpoint?**

This information is part of the policy configuration and is stored on a disk. If you want this
information to be stored with encryption,
[configure gateway encryption in your runtime](https://docs.mulesoft.com/mule-gateway/mule-gateway-encryption-mule4).

**How are the OAuth tokens cached?**

OAuth 2.0 tokens are cached only in memory and are never written to disk.

**Does the policy communicate with Anypoint Platform on a per-request basis?**

No, the policy uses client applications previously retrieved by the engine. This enables the policy
to continue working even if the connection with the management plane is lost. If you want the client
application information that is written on disk to be encrypted,
[configure gateway encryption in your runtime](https://docs.mulesoft.com/mule-gateway/mule-gateway-encryption-mule4).

**Can I configure the Rate-Limiting SLA policy after I configure the OpenID Connect Access Token
Enforcement policy?**

Yes, you can. Apply the Rate-Limiting SLA policy after the OpenID Connect Access Token Enforcement
policy and provide a `Client ID Expression` value using the following DataWeave 2.0 expression:

`#[authentication.principal]`

Because the identity of the requester is already validated by the OpenID Connect Access Token
Enforcement policy, you can leave the `Client Secret Expression` field empty.

**Where can I find the information associated with the token after it has been validated?** The
information is available in the authentication object. For more information, see
[Token Validation Endpoint Information for Mule Applications](#leveraging-TVE-information).
