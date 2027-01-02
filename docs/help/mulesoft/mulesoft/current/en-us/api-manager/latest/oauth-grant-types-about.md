---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 69044efd2e65aceb5f85c77f1b9de39d174d16895bdd01f477ff6b79f3d24db8
title: OAuth 2.0 Grant Types
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-manager/latest/oauth-grant-types-about.md
canonical_url: https://docs.mulesoft.com/api-manager/latest/oauth-grant-types-about
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 51fe418c7918a500609808d446718b4ac0206826fe359591d19dee056c0558a6
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
---
product: API Manager
version: 2.x
is-latest-version: true
---

# OAuth 2.0 Grant Types

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

OAuth 2.0 specifies the following grant type methods for requesting a token:

- AUTHORIZATION\_CODE

- IMPLICIT

- RESOURCE\_OWNER\_PASSWORD\_CREDENTIALS

- CLIENT\_CREDENTIALS

For RAML-based APIs, you must update the RAML to match the OAuth 2.0 security schema. The following
table maps the RAML grant types to grant type names in the OAuth 2.0 policy configuration:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Authorization Grant Types Defined in RAML Definition</th><th>Equivalent Authorization Grant Type to Enable in the OAuth Provider Policy</th><th>Supported in embedded APIkit Console?</th></tr></thead><tbody><tr><td><div><div><p><code>[implicit]</code></p></div></div></td><td><div><div><p>Implicit</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p><code>[client_credentials]</code></p></div></div></td><td><div><div><p>Client Credentials</p></div></div></td><td><div><div><p>No</p></div></div></td></tr><tr><td><div><div><p><code>[password]</code></p></div></div></td><td><div><div><p>Resource Owner Password Credentials</p></div></div></td><td><div><div><p>No</p></div></div></td></tr><tr><td><div><div><p><code>[authorization_code]</code></p></div></div></td><td><div><div><p>Authorization Code</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr></tbody></table>

[Reviewing OAuth 2.0 Policy Prerequisites](https://docs.mulesoft.com/api-manager/latest/about-configure-api-for-oauth) document has additional
details about this.

## Authorization Code Grant Type

The Authorization Code grant type is the most frequently used grant type and the most secure.

To get a token using this grant type, the following information needs to be specified in the HTTP
request to the Provider:

- Client ID of the client application

- Client Secret of the client application

- Redirect URL as specified on the client application definition

### HTTP request example against the provider to get a token

Assuming that the provider is accessible on `http://localhost:8081` and the redirect URL of your
client application is `http://localhost:1234`:

Request authorization:

```console
curl “http://localhost:8081/authorize” \
-d “response_type=code&client_id=<application Client ID> \
&scope=&redirect_uri=http://localhost:1234” \
-X POST
```

The login page appears in the browser. After the user logs in, the provider sends a redirect to the
`redirect_uri`. This redirect includes additional properties, including an access code.

Response:

http://localhost:1234/?code=<authorization code>#/login

Send the access code to the token endpoint in a request that also includes the client ID, the client
secret and some of the information in the previous call:

Request token:

```console
curl “http://localhost:8081/access-token” \
-d “grant_type=authorization_code&client_id=<application Client ID>&client_secret=<application Client Secret> \
&code=<authorization code>&redirect_uri=<http://localhost:1234 as in the previous request>” \
-X POST
```

JSon Response:

{ "expires\_in":86400, "token\_type":"bearer", "refresh\_token":"<oauth refresh token>",
"access\_token":"<oauth token>" }

## Implicit

The implicit grant type is not as secure as, but easier to use than the authorization code grant
type. Javascript clients and mobile applications often use this grant type. The authorization server
issues an access token directly and skips the step of issuing an intermediate access code.

### HTTP request example against the provider to get a token

Assuming that the provider is accessible on `http://localhost:8081` and the redirect URL of your
client application is `http://localhost:1234`:

Invoke the authorization endpoint with a request that includes the client ID, the type of
authorization you want to perform, the redirect URL, and the scopes you want to authorize. The
structure of the request should look like the URI below:

Request token:

```console
curl “http://localhost:8081/authorize” \
-d “grant_type=implicit&client_id=<application Client ID> \
&redirect_uri=http://localhost:1234&response_type=token” \
-X POST
```

This displays the login page in the browser. After the user logs in, the provider sends a redirect
to the `redirect_uri`. This redirect already includes the token, not just an access code:

Response:

http://localhost:1234/#access\_token=<oauth token>&token\_type=bearer&expires\_in=86400

## Resource Owner Password Credentials

The resource owner password credentials grant type is less secure than both the implicit and the
authorization code grant types. The client needs to handle the user’s credentials. This requires
that users have a high degree of trust in the client. This grant type is often used when the
consumer of the protected resource is a widget of the same service.

### HTTP request example against the provider to get a token

Assuming that the provider is accessible on `http://localhost:8081`:

Send a POST request to the token endpoint that includes the user name and password:

Request token:

```console
curl "http://localhost:8081/access-token” \
-d “grant_type=password&response_type=token&username=<username> \
&password=<password>&client_id=<application client ID> \
&client_secret=<application client secret>" \
-X POST
```

JSon Response Example:

```json
{
  "expires_in": 86400,
  "token_type": "bearer",
  "refresh_token": "<refresh oauth token>",
  "access_token": "<oauth token>"
}
```

## Client Credentials

The client credentials grant type is the least secure grant type. Use this grant type when the
client is the resource owner or an authorization has previously been arranged with the authorization
server. In this grant type, an access token is obtained if the client identifier and the client
secret are valid.

### HTTP request example against the provider to get a token

Assuming that the provider is accessible on `http://localhost:8081` and the redirect URL of your
client application is `http://localhost:1234`:

Send a POST request to the token endpoint that includes the user name and password:

Request token:

```console
curl “http://localhost:8081/access-token” \
-d “grant_type=client_credentials&client_id=<application client ID> \
&client_secret=<application Client Secret>&response_type=token” \
-X POST
```

JSon Response:

http://localhost:1234/#access\_token=<oauth token>&token\_type=bearer&expires\_in=86400

## See Also

- [Mule OAuth 2.0 Provider](https://docs.mulesoft.com/api-manager/latest/mule-oauth-provider-landing-page)
