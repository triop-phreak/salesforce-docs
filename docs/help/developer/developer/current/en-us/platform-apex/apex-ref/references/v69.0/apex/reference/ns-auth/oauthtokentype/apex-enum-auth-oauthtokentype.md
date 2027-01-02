---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 012b7f8fff6fa20d10a5ff4fce1904223ccca0ddd985123a1351a976ae9568e0
title: OauthTokenType Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/oauthtokentype/apex-enum-auth-oauthtokentype.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-auth-oauthtokentype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53c14835427de06bb3fd61ea6e676bafdbc69024df5b8415552312715fa3d682
products:
  - Salesforce Platform
---

# OauthTokenType Enum

Specifies the type of Salesforce-issued OAuth 2.0 token being revoked in the `OauthToken.revokeToken` method.

## Enum Values

The following are the values of the `Auth.OauthTokenType` enum.

|Value|Description|
|-----|-----------|
|`ACCESS_TOKEN`|An opaque access token, which Salesforce grants to a client when it successfully completes an authorization flow. Salesforce grants opaque access tokens by default.|
|`DELETE_TOKEN`|A delete token, which can be queried and used to revoke refresh tokens and associated access tokens.|
|`REFRESH_TOKEN`|A refresh token, which Salesforce grants to a client as a result of the refresh token flow. Refresh tokens are used to get more access tokens.|
|`ORG_JWT`|A JSON Web Token (JWT)-based access token, which Salesforce grants to a client when it successfully completes an authorization flow. Salesforce grants JWT-based access tokens if you enable them for a connected app or external client app.|

