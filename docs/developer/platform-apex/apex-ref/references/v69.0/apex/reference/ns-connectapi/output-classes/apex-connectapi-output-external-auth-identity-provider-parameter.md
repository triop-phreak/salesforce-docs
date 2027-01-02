---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07746efc153c786e698367400e8ee6d8357652e05ee0c3149cec0f1da39afa8e
title: ConnectApi.ExternalAuthIdentityProviderParameter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-external-auth-identity-provider-parameter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-external-auth-identity-provider-parameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cef67b9f2cfd26ba3e6c54b8f51b7be3a929250780f930842d04825150aed156
products:
  - Salesforce Platform
---

# ConnectApi.ExternalAuthIdentityProviderParameter

External auth identity provider parameter.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`parameterName`|String|The name of the external auth identity provider parameter.|63.0|
|`parameterType`|[`ConnectApi.​ExternalAuth​IdentityProvider​ParameterType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiexternalauthidentityproviderparamtype)|Parameter type for an external auth identity provider.|63.0|
|`parameterValue`|String|If `parameterType` describes a literal value then the literal value is stored in this property.|63.0|
|`sequenceNumber`|Integer|Specifies the order of parameters to apply when an external auth identity provider has more than one parameter. Priority is from lower to higher numbers, for example, `1` is the highest priority.|63.0|

**See Also**  


-   [ConnectApi.ExternalAuthIdentityProvider](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-external-auth-identity-provider.md)

