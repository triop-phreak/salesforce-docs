---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa21211d4a790656fdfcb0d99a8c51da62a59553273c55646aaea6cc632fc474
title: ConnectApi.OAuthCredentialAuthUrl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-o-auth-credential-auth-url.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-auth-credential-auth-url.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3535498ec660030497a38f69abe09c8e84bf1da3819e0900fa66e96f307e9132
products:
  - Salesforce Platform
---

# ConnectApi.OAuthCredentialAuthUrl

OAuth authentication URL for a credential.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`authenticationUrl`|String|Authentication URL for the user external credential.<br/>Authentication URLs have encoded and escaped special characters. Before using the URL, undo the encoded and escaped characters.|56.0|
|`external​Credential`|String|Fully qualified developer name of the external credential.|56.0|
|`principalName`|String|Name of the external credential named principal.|56.0|
|`principalType`|[`ConnectApi.​CredentialPrincipal​Type`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicredentialprincipaltype)|Type of credential principal. Values are:<ul><li>`AwsStsPrincipal`</li><li>`NamedPrincipal`</li><li>`PerUserPrincipal`</li></ul>|56.0|

