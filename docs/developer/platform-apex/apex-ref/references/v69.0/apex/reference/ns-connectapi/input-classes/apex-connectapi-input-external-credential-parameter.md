---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e326fcf206f2dfd732ef68007f2f691a2f7028a9a8983af8a31fd5856d514509
title: ConnectApi.ExternalCredentialParameterInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-external-credential-parameter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-external-credential-parameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92903e4703bf39a49abb3bd0cee754569a4fe0c04f0e2c862da95ab842e22860
products:
  - Salesforce Platform
---

# ConnectApi.ExternalCredentialParameterInput

External credential parameter input.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`id`|String|Parameter ID.|Optional|58.0|
|`parameter​Description`|String|Parameter description.|Optional|58.0|
|`parameterName`|String|Parameter name of the external credential.|Required|58.0|
|`parameterType`|[`ConnectApi.​ExternalCredential​ParameterType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiexternalcredentialparametertype)|Parameter type of the external credential. Values are:<ul><li>`AdditionalRefreshStatusCode`</li><li>`AuthParameter`</li><li>`AuthProvider`</li><li>`AuthProviderUrl`</li><li>`AuthProviderUrlQueryParameter`</li><li>`JwtBodyClaim`</li><li>`JwtHeaderClaim`</li><li>`ManagedByComponent`</li><li>`ManagedByFeature`</li><li>`SfHttpRequestExtensionName`</li><li>`SigningCertificate`</li></ul>|Required|58.0|
|`parameterValue`|String|Parameter value of the external credential.|Required|58.0|

**See Also**  


-   [ConnectApi.ExternalCredentialInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-external-credential.md)
-   [ConnectApi.ExternalCredentialPrincipalInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-external-credential-principal.md)

