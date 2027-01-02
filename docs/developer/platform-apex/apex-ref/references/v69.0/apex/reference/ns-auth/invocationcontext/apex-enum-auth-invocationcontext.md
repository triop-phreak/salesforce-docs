---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72c2361c3e041abaed13630f90dcf32b2abb2858988c43576168cc463c23eeab
title: InvocationContext Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/invocationcontext/apex-enum-auth-invocationcontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-auth-invocationcontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76009b8100ba852ea7643582758a55c65de0d951cd43bbeb83ffccb0fadc080f
products:
  - Salesforce Platform
---

# InvocationContext Enum

The context in which the connected app is invoked, such as the protocol flow used and the token type issued, if any. Developers can use the context information to write code that is unique to the type of invocation.

## Enum Values

The following are the values of the `Auth.InvocationContext` enum.

|Value|Description|
|-----|-----------|
|`ASSET_TOKEN`|Reserved for future use.|
|`OAUTH1`|Context used when authentication is through ​an OAuth 1.0A flow.|
|`OAUTH2_JWT_BEARER_TOKEN`|Context used when authentication is through a JSON-based Web Token (JWT) bearer token flow.|
|`OAUTH2_SAML_ASSERTION`|Context used when authentication is through an OAuth 2.0 SAML assertion flow.|
|`OAUTH2_SAML_BEARER_ASSERTION`|Context used when authentication is through an OAuth 2.0 SAML bearer assertion flow.|
|`OAUTH2_USERNAME_PASSWORD`|Context used when authentication is through an OAuth 2.0 username-password flow.|
|`OAUTH2_USER_AGENT_ID_TOKEN`|Context used when issuing an ID token through an OAuth 2.0 user-agent flow.|
|`OAUTH2_USER_AGENT_TOKEN`|Context used when authentication is through an OAuth 2.0 user agent flow.|
|`OAUTH2_WEB_SERVER`|Context used when authentication is through a web server authentication flow.|
|`OPENIDCONNECT`|Context used when authentication is through an OpenID Connect authentication flow.|
|`REFRESH_TOKEN`|Context used when renewing tokens issued by a web server or user-agent flow.|
|`SAML_ASSERTION`|Context used when authentication is through a SAML assertion flow.|
|`UNKNOWN`|Context is unknown.|
|`USERID_ENDPOINT`|Context used when issuing an access token through a UserInfo endpoint.|

**See Also**  


-   [Salesforce Help: Authenticating Apps with OAuth](https://help.salesforce.com/apex/HTViewHelpDoc?id=remoteaccess_authenticate.htm&language=en_US)

