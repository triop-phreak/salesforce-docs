---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c9dc750533fde08b65d74d5a70ade8a2c1c9a28cf9dc834004bdaa4d3d5a345
title: ConnectApi.ExternalCredential
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-external-credential.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-external-credential.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55c0d2e4a6766226edf0189862c626346602c7b77900674f6e33c7b2a08d573e
products:
  - Salesforce Platform
---

# ConnectApi.ExternalCredential

External credential, including the named credentials and principals associated with it and the type and status of each principal.

If you don’t have the View Setup and Configuration permission, some properties are empty or show limited information.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`authenticationProtocol`|[`ConnectApi.​CredentialAuthentication​Protocol`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicredentialauthenticationprotocol)|Authentication protocol of the external credential. Values are:<ul><li>`AwsSv4`</li><li>`Basic`</li><li>`Custom`</li><li>`Jwt`</li><li>`OAuth`</li></ul>|56.0|
|`authenticationProtocol​Variant`|[`ConnectApi.​CredentialAuthentication​ProtocolVariant`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicredentialauthenticationprotocolvariant)|Authentication protocol variant of the external credential. Values are:<ul><li>`AwsSv4_STS`—AWS Signature Version 4 with Security Token Service.</li><li>`ClientCredentialsClientSecret`—OAuth 2.0 Client Credentials client secret. Client secrets are sent in the callout’s request body.</li><li>`ClientCredentialsClientSecretBasic`—OAuth 2.0 Client Credentials client secret. Client secrets are sent in the callout’s authorization header, as with Basic authentication.</li><li>`ClientCredentialsJwtAssertion`—OAuth 2.0 Client Credentials JSON Web Token assertion.</li><li>`JwtBearer`—OAuth 2.0 JSON Web Token bearer flow.</li><li>`NoAuthentication`—No authentication.</li><li>`RolesAnywhere`—AWS Signature Version 4 with Identity and Access Management (IAM) Roles Anywhere.</li></ul>|57.0|
|`authenticationStatus`|[`ConnectApi.​CredentialAuthentication​Status`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicredentialauthenticationstatus)|Status of the credential authentication.|56.0|
|`createdByNamespace`|String|Namespace of the package that created the external credential.|59.0|
|`customHeaders`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CredentialCustom​Header`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-credential-custom-header.md)>|List of custom headers.|57.0|
|`developerName`|String|Fully qualified developer name of the external credential.|56.0|
|`id`|String|External credential ID.|58.0|
|`masterLabel`|String|External credential label.|56.0|
|`parameters`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ExternalCredential​Parameter`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-external-credential-parameter.md)>|List of parameters of the external credential.|57.0|
|`principals`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ExternalCredential​Principal`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-external-credential-principal.md)>|List of principals the credential has.|56.0|
|`relatedNamed​Credentials`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​NamedCredential`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-named-credential.md)>|List of named credentials associated to the external credential.|56.0|
|`url`|String|Connect REST API URL for the external credential.|58.0|

**See Also**  


-   [ConnectApi.ExternalCredentialList](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-external-credential-list.md)
-   [ConnectApi.NamedCredential](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-named-credential.md)

