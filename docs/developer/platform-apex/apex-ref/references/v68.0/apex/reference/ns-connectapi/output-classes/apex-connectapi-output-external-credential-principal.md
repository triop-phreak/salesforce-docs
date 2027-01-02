---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c39fdaeffc0ab82d7d78810593b0c8b66d5250c468a98d24869d52accec93ee0
title: ConnectApi.ExternalCredentialPrincipal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-external-credential-principal.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-external-credential-principal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32de4e191b70ba05a6e3333bf0c428d73cff9ae6ba3f78cd625c7718e1365eac
products:
  - Salesforce Platform
---

# ConnectApi.ExternalCredentialPrincipal

External credential principal.

If you don’t have the View Setup and Configuration permission, some properties are empty or show limited information.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`authenticationStatus`|[`ConnectApi.​CredentialAuthentication​Status`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicredentialauthenticationstatus)|Status of the credential authentication.|56.0|
|`id`|String|ID of the external credential principal.|58.0|
|`parameters`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ExternalCredential​Parameter`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-external-credential-parameter.md)>|List of external credential parameters.|58.0|
|`principalAccess`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ExternalCredential​PrincipalAccess`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-external-credential-principal-access.md)>|List of access entities associated with the external credential principal.|58.0|
|`principalName`|String|Name of the external credential named principal.|56.0|
|`principalType`|[`ConnectApi.​CredentialPrincipal​Type`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicredentialprincipaltype)|Type of credential principal. Values are:<ul><li>`AwsStsPrincipal`</li><li>`NamedPrincipal`</li><li>`PerUserPrincipal`</li></ul>|56.0|
|`sequenceNumber`|Integer|Sequence number of the external credential principal.|58.0|

**See Also**  


-   [ConnectApi.ExternalCredential](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-external-credential.md)

