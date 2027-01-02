---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86400b5db036d67c144cda286ac1066bd57cde356225856b41cd487c4fd97393
title: Revoking OAuth Tokens
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/oauth-revoking-tokens.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-revoking-tokens.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33c5bf5cb418d003e0f9581494cfab976119cdf84e4c132743611f72c4534555
products:
  - Mobile App
---
# Revoking OAuth Tokens

When a user logs out of an app, or the app times out or in other ways becomes invalid, the logged-in users’ credentials are cleared from the mobile app. This effectively ends the connection to the server. Also, Mobile SDK revokes the refresh token from the server as part of logout.

## Revoke Tokens with a POST Request

To revoke OAuth 2.0 tokens, use the revocation endpoint.

`https://{MyDomainName}.my.salesforce.com/services/oauth2/revoke`

Construct a POST request that uses the `application/x-www-form-urlencoded` format in the HTTP request entity-body. For example:

```bash
    POST /revoke HTTP/1.1
    Host: https://MYDOMAINNAME.my.salesforce.com/services/oauth2/revoke
    Content-Type: application/x-www-form-urlencoded

    token=CURRENTTOKEN
```

If an access token is included, Salesforce invalidates it and revokes the token. If a refresh token is included, Salesforce revokes it and any associated access tokens.

Salesforce indicates successful processing of the request by returning an HTTP 200 status code. For all error conditions, Salesforce returns a 400 status code along with one of the following error responses.

- `unsupported_token_type`—Token type not supported
- `invalid_token`—Token was invalid

For a sandbox, use `_MyDomainName_--_SandboxName_.sandbox.my.salesforce.com` instead of `_MyDomainName_.my.salesforce.com`.


