---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4a37d805c2ce3069c2fdb15ff51cce205f584a1cc5516cee9855d422ecb644a
title: ConnectApi.ExtensionInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-extension.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-extension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df6b39516c472ab466927a3b56cf9558cef43f5f9cd2210baf71d11c3f55a38a
products:
  - Salesforce Platform
---

# ConnectApi.ExtensionInput

An extension.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`alternative​Representation`|[`ConnectApi.AlternativeInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-alternative.md)|Alternative representation of the extension.|Required|40.0|
|`extensionId`|String|ID of the extension.|Required|40.0|
|`payload`|String|Payload associated with the extension.|Required|40.0|
|`payloadVersion`|String|Payload version that identifies the structure of the payload associated with the extension.|Optional|40.0|

**See Also**  


-   [ConnectApi.ExtensionsCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-extensions-capability.md)

