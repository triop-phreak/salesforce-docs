---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 604654dc1d36b8375e67ed9f12a4bee88d5edeb61956150261a655eab4fa7ad8
title: ConnectApi.ExternalAuthIdentityProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-external-auth-identity-provider.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-external-auth-identity-provider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65d37099a24bfaee31849b0d0b956660f4464e684f42d332e32c36c1a233d396
products:
  - Salesforce Platform
---

# ConnectApi.ExternalAuthIdentityProvider

External auth identity provider.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`authenticationFlow`|[`ConnectApi.​IdentityProvider​AuthFlow`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiidentityproviderauthflow)|Authentication flow to get tokens to call protected APIs. Values are:<ul><li>`AuthorizationCode`</li><li>`ClientCredentials`</li></ul>|62.0|
|`authenticationProtocol`|[`ConnectApi.​IdentityProvider​AuthProtocol`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiidentityproviderauthprotocol)|Authentication protocol required to access the external system. Values are:<ul><li>`OAuth`</li></ul>|62.0|
|`authorizeUrl`|String|Authorization endpoint URL for the external system.|62.0|
|`callbackUrl`|String|For the Authorization Code authentication flow, the callback URL that's used by the external system after authorization.|62.0|
|`clientAuthentication`|[`ConnectApi.​IdentityProvider​ClientAuth`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiidentityproviderclientauth)|Client authentication method that describes how credentials are sent to the authorization server. Values are:<ul><li>`ClientSecretBasic`</li><li>`ClientSecretPost`</li><li>`Custom`</li></ul>|63.0|
|`createdByNamespace`|String|Namespace of the package that created the external auth identity provider.|62.0|
|`credentials`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ExternalAuth​IdentityProvider​Credential`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-external-auth-identity-provider-credential.md)>|List of the external auth identity provider credentials.|62.0|
|`description`|String|Description of the external auth identity provider.|62.0|
|`fullName`|String|Full name of the external auth identity provider. The full name can include a namespace prefix.|62.0|
|`id`|String|External auth identity provider ID.|62.0|
|`label`|String|External auth identity provider label.|62.0|
|`parameters`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ExternalAuth​IdentityProvider​Parameter`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-external-auth-identity-provider-parameter.md)>|List of custom request parameters.|63.0|
|`standardExternal​IdentityProvider`|String|Reference to a standard external auth identity provider.|63.0|
|`tokenUrl`|String|Token endpoint URL to retrieve tokens from the external system. Required for all OAuth 2.0 authentication flows.|62.0|
|`url`|String|Connect REST API URL for the external auth identity provider.|62.0|
|`userInfoUrl`|String|User info URL to retrieve user profile information from the external system.|62.0|

**See Also**  


-   [ConnectApi.ExternalAuthIdentityProviderList](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-external-auth-identity-provider-list.md)
-   [createExternalAuthIdentityProvider(requestBody)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-namedcredentials-static-methods.md#createexternalauthidentityproviderrequestbody)
-   [getExternalAuthIdentityProvider(fullName)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-namedcredentials-static-methods.md#getexternalauthidentityproviderfullname)
-   [updateExternalAuthIdentityProvider(developerName, requestBody)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-namedcredentials-static-methods.md#updateexternalauthidentityproviderdevelopername-requestbody)

