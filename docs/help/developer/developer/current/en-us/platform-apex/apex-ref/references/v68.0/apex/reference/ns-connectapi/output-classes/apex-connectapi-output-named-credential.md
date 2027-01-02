---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 823f58cce6d758d14dd0c3e5a380b10eec7349b62f911407bb07ec61acbb7967
title: ConnectApi.NamedCredential
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-named-credential.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-named-credential.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 720938aeead5bf008b6e148753efe101bbf4dc94292bd3e31e4851bca9b5b0e3
products:
  - Salesforce Platform
---

# ConnectApi.NamedCredential

Named credential associated with an external credential.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`calloutOptions`|[`ConnectApi.​NamedCredential​CalloutOptions`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-named-credential-callout-options.md)|Callout options for the named credential.|58.0|
|`calloutStatus`|[`ConnectApi.​CalloutStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicalloutstatus)|Indicates whether a named credential is enabled for callout. Values are:<ul><li>`Disabled`</li><li>`Enabled`</li></ul>|59.0|
|`calloutUrl`|String|URL of the named credential in a callout.|58.0|
|`createdByNamespace`|String|Namespace of the package that created the named credential.|59.0|
|`customHeaders`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CredentialCustom​Header`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-credential-custom-header.md)>|Custom HTTP headers for the named credential.|58.0|
|`description`|String|Description of the named credential.|64.0|
|`developerName`|String|Fully qualified developer name of the named credential.|56.0|
|`externalCredentials`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ExternalCredential`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-external-credential.md)>|External credentials used by the named credential.|58.0|
|`id`|String|Named credential ID.|58.0|
|`masterLabel`|String|Named credential label.|56.0|
|`networkConnection`|[`ConnectApi.​NetworkConnection`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-network-connection.md)|PrivateConnect outbound network connection for the named credential.|58.0|
|`parameters`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​NamedCredential​Parameter`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-named-credential-parameter.md)>|Named credential parameters.|58.0|
|`type`|[`ConnectApi.​NamedCredentialType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapinamedcredentialtype)|Type of named credential. Values are:<ul><li>`PrivateEndpoint`</li><li>`SecuredEndpoint`</li></ul>|58.0|
|`url`|String|Connect REST API URL of the named credential.|58.0|

**See Also**  


-   [ConnectApi.ExternalCredential](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-external-credential.md)
-   [ConnectApi.NamedCredentialList](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-named-credential-list.md)

