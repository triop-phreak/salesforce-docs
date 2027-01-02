---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19376a38bb013839c8dd12eba71b9dc82d5928d477dd4da2a2107ea78c126d17
title: ConnectApi.ActivationExternalPlatform
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-activation-external-platform.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-activation-external-platform.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4bc51653120bbd7136b72be1a4fbbedc7f52e7870e1c451786fdf2dbd438e45
products:
  - Salesforce Platform
---

# ConnectApi.ActivationExternalPlatform

Represents information about an activation external platform.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`attributeConfig`|[`ConnectApi.ActivationExternalPlatformAttributeConfig`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-activation-external-platform-attribute-config.md)|Attribute configuration for the external platform.|64.0|
|`createdBy`|[`ConnectApi.CdpUser`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-user.md)|User who created the external platform.|57.0|
|`createdDate`|String|When the external platform was created.|57.0|
|`creationType`|[`ActivationPlatformCreationTypeEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiactivationplatformcreationtype)|Creation type of the external platform.<ul><li>`Json`</li><li>`Manual`</li></ul>|64.0|
|`id`|String|The 18-character ID of the external platform.|57.0|
|`keyPrefixName`|String|Namespace prefix of the external platform.|64.0|
|`label`|String|Label of the external platform.|57.0|
|`lastModifiedBy`|[`ConnectApi.CdpUser`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-user.md)|User who last modified the external platform.|57.0|
|`lastModifiedDate`|String|When the external platform was last modified.|57.0|
|`name`|String|Name of the external platform.|57.0|
|`namespace`|String|Name space of the external platform.|57.0|
|`privacyType`|[`ActivationPlatformPrivacyTypeEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiactivationplatformprivacytype)|Privacy type of the external platform.<ul><li>`NotApplicable`</li><li>`ServiceProvider`</li><li>`ThirdParty`</li><li>`UpdateFailed`</li></ul>|64.0|
|`status`|[`ActivationPlatformStatusEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiactivationplatformstatus)|Status of the external platform.<ul><li>`Active`</li><li>`Error`</li><li>`Inactive`</li><li>`Processing`</li></ul>|64.0|
|`type`|[`ActivationPlatformTypeEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiactivationplatformtype)|Platform type of the external platform.<ul><li>`Advertising`</li><li>`Analytics`</li><li>`Marketing`</li><li>`Publishing`</li><li>`Technology`</li></ul>|64.0|
|`url`|String|URL of the external platform.|57.0|

