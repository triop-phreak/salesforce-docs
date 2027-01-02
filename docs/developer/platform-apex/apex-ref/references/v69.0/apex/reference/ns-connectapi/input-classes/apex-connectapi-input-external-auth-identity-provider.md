---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0adbac2dd01a9d9f0d15640234996a1056c65192315d2103bcf2ffdf2b2d719
title: ConnectApi.ExternalAuthIdentityProviderInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-external-auth-identity-provider.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-external-auth-identity-provider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fb5ce445fe612ca1d7d07f73b50e183f142baa328889dab156416322c8d9e88
products:
  - Salesforce Platform
---

# ConnectApi.ExternalAuthIdentityProviderInput

External auth identity provider input.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`authenticationFlow`|[`ConnectApi.​IdentityProvider​AuthFlow`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiidentityproviderauthflow)|Authentication flow to get tokens to call protected APIs. Values are:<ul><li>`AuthorizationCode`</li><li>`ClientCredentials`</li></ul>|Required|62.0|
|`authenticationProtocol`|[`ConnectApi.​IdentityProvider​AuthProtocol`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiidentityproviderauthprotocol)|Authentication protocol required to access the external system. Values are:<ul><li>`OAuth`</li></ul>|Required|62.0|
|`authorizeUrl`|String|Authorization endpoint URL for the external system.|Required when the `authenticationProtocol` is `OAuth` and the `authenticationFlow` is `AuthorizationCode`. Otherwise, Optional.|62.0|
|`clientAuthentication`|[`ConnectApi.​IdentityProvider​ClientAuth`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiidentityproviderclientauth)|Client authentication method that describes how credentials are sent to the authorization server. Values are: <ul><li>`ClientSecretBasic`</li><li>`ClientSecretPost`</li><li>`Custom`</li></ul><br/>The default value is `ClientSecretBasic`.|Optional|63.0|
|`description`|String|Description of the external auth identity provider.|Optional|62.0|
|`fullName`|String|Full name of the external auth identity provider. The full name can include a namespace prefix.|Required|62.0|
|`label`|String|External auth identity provider label.|Required|62.0|
|`parameters`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ExternalAuth​IdentityProvider​Parameter`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-external-auth-identity-provider-parameter.md)>|List of custom request parameters to customize and extend requests to the identity provider’s token endpoint.|Optional|63.0|
|`standardExternal​IdentityProvider`|String|Reference to a standard external auth identity provider.|Optional|63.0|
|`tokenUrl`|String|Token endpoint URL to retrieve tokens from the external system. Required for all OAuth 2.0 authentication flows.|Required|62.0|
|`userInfoUrl`|String|User info URL to retrieve user profile information from the external system.<br/>Applicable only when the `authenticationProtocol` is `OAuth`.|Optional|62.0|

**See Also**  


-   [createExternalAuthIdentityProvider(requestBody)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-namedcredentials-static-methods.md#createexternalauthidentityproviderrequestbody)
-   [updateExternalAuthIdentityProvider(developerName, requestBody)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-namedcredentials-static-methods.md#updateexternalauthidentityproviderdevelopername-requestbody)

