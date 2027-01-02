---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e38d23eec66e379dd0bddc62afbf59d79238fc6367027f98eba4d0863513f0d
title: ConnectApi.ActivationContactPointInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-activation-contact-point.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-activation-contact-point.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc6c61ba71f76d6acf24f8df824d77a69ac01ef1cb36e0989a96e6c1c25b62d9
products:
  - Salesforce Platform
---

# ConnectApi.ActivationContactPointInput

Represents the activation contact point input.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`attributesConfig`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\< [`ConnectApi.ContactPointAttributeInput`>](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-contact-point-attribute.md)|Attributes for the contact point.| |60.0|
|`entityName`|String|Entity name for the contact point.| |60.0|
|`externalPlatformHashMethod`|String|External platform hash method for the contact point.| |60.0|
|`filterExpression`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\< [`ConnectApi.DMOFilterInput`>](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-d-m-o-filter.md)|Filter expression for the contact point.| |60.0|
|`queryPathConfig`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\< [`ConnectApi.QueryPathInputConfig`>](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-query-path-config.md)|Query path configuration list.| |60.0|
|`sourcesConfig`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\< [`ConnectApi.ContactPointSourceInput`>](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-contact-point-source.md)|Source configurations for the contact point.| |60.0|
|`type`|[`ContactPointTypeRepresentationEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicontactpointtype)|Type of contact point.<ul><li>`Email`</li><li>`Maid`</li><li>`Ott`</li><li>`Phone`</li><li>`Push`</li><li>`Subscriber_Key_Email`</li><li>`Subscriber_Key_Phone`</li><li>`WhatsApp`</li></ul>| |60.0|

