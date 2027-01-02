---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ca3eebc90f18ced16b875688c0b65051f30cff7eddf186b7a836a46f445ec39
title: ConnectApi.CredentialInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-credential.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-credential.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bf189b525eb58b17c3538f35fbb86bd610f679e12e4dea8ad9ad720b77d425a
products:
  - Salesforce Platform
---

# ConnectApi.CredentialInput

Credential input.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`authentication​Protocol`|[`ConnectApi.​Credential​Authentication​Protocol`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicredentialauthenticationprotocol)|Authentication protocol of the external credential. Values are:<ul><li>`AwsSv4`</li><li>`Basic`</li><li>`Custom`</li><li>`Jwt`</li><li>`OAuth`</li></ul>|Required|56.0|
|`authentication​ProtocolVariant`|[`ConnectApi.​Credential​Authentication​ProtocolVariant`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicredentialauthenticationprotocolvariant)|Authentication protocol variant of the external credential. Values are:<ul><li>`AwsSv4_STS`—AWS Signature Version 4 with Security Token Service.</li><li>`ClientCredentialsClientSecret`—OAuth 2.0 Client Credentials client secret. Client secrets are sent in the callout’s request body.</li><li>`ClientCredentialsClientSecretBasic`—OAuth 2.0 Client Credentials client secret. Client secrets are sent in the callout’s authorization header, as with Basic authentication.</li><li>`ClientCredentialsJwtAssertion`—OAuth 2.0 Client Credentials JSON Web Token assertion.</li><li>`JwtBearer`—OAuth 2.0 JSON Web Token bearer flow.</li><li>`NoAuthentication`—No authentication.</li><li>`RolesAnywhere`—AWS Signature Version 4 with Identity and Access Management (IAM) Roles Anywhere.</li></ul>If specified, the authentication protocol variant must match the actual protocol variant of the external credential.|Optional|57.0|
|`credentials`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​Credential​ValueInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-credential-value.md)>|Map of protocol-specific credentials.<br/>Authentication protocols have credential allowlists and encryption rules.<br/><ul><li>`AwsSv4`—`awsAccessKeyId` (not encrypted), `awsSecretAccessKey` (encrypted), `awsRoleArn` (not encrypted)</li><li>`Custom`—Any credential name is valid (user sets encryption rules)</li></ul>|Required|56.0|
|`externalCredential`|String|Fully qualified developer name of the external credential.|Required|56.0|
|`principalName`|String|Name of the external credential named principal.|Required if `principalType` is `NamedPrincipal`|56.0|
|`principalType`|[`ConnectApi.​Credential​Principal​Type`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicredentialprincipaltype)|Type of credential principal. Values are:<ul><li>`AwsStsPrincipal`</li><li>`NamedPrincipal`</li><li>`PerUserPrincipal`</li></ul>|Required|56.0|

