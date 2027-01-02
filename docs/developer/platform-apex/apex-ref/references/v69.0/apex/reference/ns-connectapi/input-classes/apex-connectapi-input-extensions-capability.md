---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93cc10e0e6daaa59b12f3a4955c4306bd2c8874951d1984256b631f8a36886c0
title: ConnectApi.ExtensionsCapabilityInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-extensions-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-extensions-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef1723f079514eb6e7356c46e3d50fea26ae1f165e4e6999d9c14243b8acae35
products:
  - Salesforce Platform
---

# ConnectApi.ExtensionsCapabilityInput

Create or update extensions associated with a feed element.

This class is a subclass of [ConnectApi.FeedElementCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feed-element-capability.md#connectapifeedelementcapabilityinput).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`itemsToAdd`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ExtensionInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-extension.md#connectapiextensioninput)>|List of extensions to associate with the feed element.|Required for creating an extension<br/>Optional for updating an extension|40.0|
|`itemsToRemove`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|List of attachment IDs to remove from the feed element.|Optional for updating an extension<br/>Don’t specify for creating an extension|41.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilitiesInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-feed-element-capabilities.md)

