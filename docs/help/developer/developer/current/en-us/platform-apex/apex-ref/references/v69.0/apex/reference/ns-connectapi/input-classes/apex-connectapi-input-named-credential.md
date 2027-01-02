---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81219aee44cafcd668ac2b50968be17823e3b36894c1ed4e5d4f3cb1d76b22de
title: ConnectApi.NamedCredentialInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-named-credential.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-named-credential.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72793d915d59ebc24940a349e39d1abd0f14a82c0ecbbbe8340bee0c03460cdf
products:
  - Salesforce Platform
---

# ConnectApi.NamedCredentialInput

Input used to create or update a named credential.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`calloutOptions`|[`ConnectApi.​NamedCredential​CalloutOptionsInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-named-credential-callout-options.md)|Callout options.|Required|58.0|
|`calloutUrl`|String|URL of the named credential in a callout.|Required|58.0|
|`customHeaders`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.CredentialCustomHeaderInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-credential-custom-header.md)>|Custom HTTP headers.|Optional|58.0|
|`description`|String|Description of the named credential.|Optional|64.0|
|`developerName`|String|Named credential developer name.|Required for creating a named credential<br/>Optional for updating a named credential|58.0|
|`external​Credentials`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ExternalCredentialInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-external-credential.md)>|External credentials used by the named credential. In version 58.0 and later only one external credential is supported.|Required|58.0|
|`masterLabel`|String|Named credential label.|Required|58.0|
|`network​Connection`|[`ConnectApi.​NetworkConnection​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-network-connection.md)|PrivateConnect outbound network connection.|Optional depending on `type`|58.0|
|`parameters`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.NamedCredentialParameterInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-named-credential-parameter.md)>|Named credential parameters.|Optional|58.0|
|`type`|[`ConnectApi.​NamedCredential​Type`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapinamedcredentialtype)|Type of named credential. Values are:<ul><li>`PrivateEndpoint`</li><li>`SecuredEndpoint`</li></ul>|Required|58.0|

