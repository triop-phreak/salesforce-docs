---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d762c6683f45d47fc39140c6fc2b9dcf3714306109860362a826369e6ec5c1f
title: ConnectApi.ExternalAuthIdentityProviderParameterInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-external-auth-identity-provider-parameter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-external-auth-identity-provider-parameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ab94e9a8b4b7ce5f059a6d97adf7ea36deb8d916556198570b59fd38127a598
products:
  - Salesforce Platform
---

# ConnectApi.ExternalAuthIdentityProviderParameterInput

External auth identity provider parameter input.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`parameterName`|String|The name of the external auth identity provider parameter.|Required|63.0|
|`parameterType`|[`ConnectApi.​ExternalAuth​IdentityProvider​ParameterType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiexternalauthidentityproviderparamtype)|Parameter type for an external auth identity provider.|Required|63.0|
|`parameterValue`|String|If `parameterType` describes a literal value then the literal value is stored in this property.|Optional|63.0|
|`sequenceNumber`|Integer|Specifies the order of parameters to apply when an external auth identity provider has more than one parameter. Priority is from lower to higher numbers, for example, `1` is the highest priority.|Optional|63.0|

**See Also**  


-   [ConnectApi.ExternalAuthIdentityProviderInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-external-auth-identity-provider.md)

