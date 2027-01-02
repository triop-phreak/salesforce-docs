---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09a0e61aa4bf148e00587b49b750a7a440636835ed60ca1b6bbd3ec39f889274
title: ConnectApi.ExtensionDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-extension-definition.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-extension-definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00a18f421c28618c7d93bd892e74a98b9566325b5a611d20c64fba71c07da3fb
products:
  - Salesforce Platform
---

# ConnectApi.ExtensionDefinition

An extension's definition.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`canAccess`|Boolean|Indicates whether users can access the extension when it’s associated with a feed element.|40.0|
|`canCreate`|Boolean|Indicates whether users can create a feed element with the extension in the org.|40.0|
|`createdDate`|Datetime|Date when the extension was created.|40.0|
|`description`|String|Description of the extension.|40.0|
|`iconUrl`|String|URL to the icon for the extension.|40.0|
|`id`|String|ID of the extension.|40.0|
|`information​Collection`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​AbstractExtension​Information`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-extension-information.md#connectapiabstractextensioninformation)>|Collection of extension information.|40.0|
|`isEnabled​InCommunity`|Boolean|Indicates whether the extension is enabled in the site.|40.0 only|
|`isEnabled​InLightningPublisher`|Boolean|Indicates whether the extension is enabled in the Lightning publisher.|40.0 only|
|`name`|String|Name of the extension.|40.0|
|`position`|Integer|Position in which the extension is displayed in the publisher.|41.0|

**See Also**  


-   [ConnectApi.ExtensionDefinitions](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-extension-definition-collection.md)

