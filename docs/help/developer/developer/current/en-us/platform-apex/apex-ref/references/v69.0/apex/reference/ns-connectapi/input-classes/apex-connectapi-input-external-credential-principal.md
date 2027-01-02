---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8415ea7670b0ae824d42686e552427208608e8c1da4d4f5fc9004e2fd8a649a9
title: ConnectApi.ExternalCredentialPrincipalInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-external-credential-principal.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-external-credential-principal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1c95ca56e90eb0e067aad2d4245efeb5da72d0c5a2958826d41c22bdf3e8f57
products:
  - Salesforce Platform
---

# ConnectApi.ExternalCredentialPrincipalInput

External credential principal input.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`id`|String|ID of the principal external credential parameter.|Optional|58.0|
|`parameters`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ExternalCredential​ParameterInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-external-credential-parameter.md)>|List of external credential parameters.|Optional|58.0|
|`principalName`|String|Principal name.|Required|58.0|
|`principalType`|[`ConnectApi.​CredentialPrincipal​Type`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicredentialprincipaltype)|Type of credential principal. Values are:<ul><li>`AwsStsPrincipal`</li><li>`NamedPrincipal`</li><li>`PerUserPrincipal`</li></ul>|Required|58.0|
|`sequenceNumber`|Integer|Sequence number.|Required|58.0|

**See Also**  


-   [ConnectApi.ExternalCredentialInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-external-credential.md)
-   [ConnectApi.NamedCredentialInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-named-credential.md)

