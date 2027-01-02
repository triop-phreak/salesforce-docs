---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe1b7c5743b8dd74c1068a74db35302a2df5d1b49f822acc4c305dba47a8417c
title: ConnectApi.ExternalCredentialInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-external-credential.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-external-credential.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be9f8f2ab34742a4facbb5b64d7a698750930bbcaf33e3141c4149e1bf6e2f62
products:
  - Salesforce Platform
---

# ConnectApi.ExternalCredentialInput

Input used to create or update an external credential.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`authentication​Protocol`|[`ConnectApi.​Credential​Authentication​Protocol`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicredentialauthenticationprotocol)|Authentication protocol of the external credential. Values are:<ul><li>`AwsSv4`</li><li>`Basic`</li><li>`Custom`</li><li>`Jwt`</li><li>`OAuth`</li></ul>|Required|58.0|
|`authentication​ProtocolVariant`|[`ConnectApi.​Credential​Authentication​ProtocolVariant`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicredentialauthenticationprotocolvariant)|Authentication protocol variant of the external credential. Values are:<ul><li>`AwsSv4_STS`—AWS Signature Version 4 with Security Token Service.</li><li>`ClientCredentialsClientSecret`—OAuth 2.0 Client Credentials client secret. Client secrets are sent in the callout’s request body.</li><li>`ClientCredentialsClientSecretBasic`—OAuth 2.0 Client Credentials client secret. Client secrets are sent in the callout’s authorization header, as with Basic authentication.</li><li>`ClientCredentialsJwtAssertion`—OAuth 2.0 Client Credentials JSON Web Token assertion.</li><li>`JwtBearer`—OAuth 2.0 JSON Web Token bearer flow.</li><li>`NoAuthentication`—No authentication.</li><li>`RolesAnywhere`—AWS Signature Version 4 with Identity and Access Management (IAM) Roles Anywhere.</li></ul>If specified, the authentication protocol variant must match the actual protocol variant of the external credential.|Optional|58.0|
|`customHeaders`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CredentialCustom​HeaderInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-credential-custom-header.md)>|List of credential custom headers.|Optional|58.0|
|`developerName`|String|Fully qualified developer name of the external credential.|Required for creating an external credential<br/>Optional for updating an external credential|58.0|
|`masterLabel`|String|External credential label.|Required|58.0|
|`parameters`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ExternalCredential​ParameterInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-external-credential-parameter.md)>|List of external credential parameters.|Optional depending on `authenticationProtocol` and `authenticationVariant`|58.0|
|`principals`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ExternalCredential​PrincipalInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-external-credential-principal.md)>|List of principals the credential has.|Optional|58.0|

