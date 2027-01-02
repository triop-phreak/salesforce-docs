---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53cc37a0f7df1ba1abd88dbf1792838eca58515d694285490f50faa879938495
title: ConnectApi.OAuthCredentialAuthUrlInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-o-auth-credential-auth-url.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-o-auth-credential-auth-url.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5be7be9051f8c3ff1e84e4955f1d38346e2b0d4a91ac712a8fe20008d775ad6
products:
  - Salesforce Platform
---

# ConnectApi.OAuthCredentialAuthUrlInput

OAuth authentication flow.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`external​Credential`|String|Fully qualified developer name of the external credential.|Required|56.0|
|`principalName`|String|Name of the external credential named principal.|Required if `principalType` is `NamedPrincipal`|56.0|
|`principalType`|[`ConnectApi.​CredentialPrincipal​Type`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicredentialprincipaltype)|Type of credential principal. Values are:<ul><li>`AwsStsPrincipal`</li><li>`NamedPrincipal`</li><li>`PerUserPrincipal`</li></ul>|Required|56.0|
|`returnUrl`|String|Return URL to apply to the authentication URL.|Optional|56.0|

