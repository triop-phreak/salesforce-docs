---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c57bb205196aa594043a1c0786482e4d6111548a8405bd999dbc92abd617590
title: ConnectApi.Credential
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-credential.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-credential.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f83d3f56a78c69a14025cb9c9e5fb5ad9ceb4ddf3b14b7f51539a94ae11cfd60
products:
  - Salesforce Platform
---

# ConnectApi.Credential

Credential.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`authentication​Protocol`|[`ConnectApi.​CredentialAuthentication​Protocol`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicredentialauthenticationprotocol)|Authentication protocol of the external credential. Values are:<ul><li>`AwsSv4`</li><li>`Basic`</li><li>`Custom`</li><li>`Jwt`</li><li>`OAuth`</li></ul>|56.0|
|`authentication​ProtocolVariant`|[`ConnectApi.​CredentialAuthentication​ProtocolVariant`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicredentialauthenticationprotocolvariant)|Authentication protocol variant of the external credential. Values are:<ul><li>`AwsSv4_STS`—AWS Signature Version 4 with Security Token Service.</li><li>`ClientCredentialsClientSecret`—OAuth 2.0 Client Credentials client secret. Client secrets are sent in the callout’s request body.</li><li>`ClientCredentialsClientSecretBasic`—OAuth 2.0 Client Credentials client secret. Client secrets are sent in the callout’s authorization header, as with Basic authentication.</li><li>`ClientCredentialsJwtAssertion`—OAuth 2.0 Client Credentials JSON Web Token assertion.</li><li>`JwtBearer`—OAuth 2.0 JSON Web Token bearer flow.</li><li>`NoAuthentication`—No authentication.</li><li>`RolesAnywhere`—AWS Signature Version 4 with Identity and Access Management (IAM) Roles Anywhere.</li></ul>|57.0|
|`authentication​Status`|[`ConnectApi.​CredentialAuthentication​Status`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicredentialauthenticationstatus)|Status of the credential authentication.|56.0|
|`credentials`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​CredentialValue`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-credential-value.md)>|Map of protocol-specific credentials.|56.0|
|`externalCredential`|String|Fully qualified developer name of the external credential.|56.0|
|`principalName`|String|Name of the external credential named principal.|56.0|
|`principalType`|[`ConnectApi.​CredentialPrincipal​Type`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicredentialprincipaltype)|Type of credential principal. Values are:<ul><li>`AwsStsPrincipal`</li><li>`NamedPrincipal`</li><li>`PerUserPrincipal`</li></ul>|56.0|

