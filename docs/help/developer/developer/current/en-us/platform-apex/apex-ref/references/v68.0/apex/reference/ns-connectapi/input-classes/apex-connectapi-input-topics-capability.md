---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e659031632abf81f53ef3c2e4e35e3374f65e4b2c5f8b80c5924af6c739c328
title: ConnectApi.TopicsCapabilityInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-topics-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-topics-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a9f034d136f97fad734b6367c952a92814d5a63467294847f84d5e13501e355
products:
  - Salesforce Platform
---

# ConnectApi.TopicsCapabilityInput

Assign topics to a feed element.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`contextTopic​Name`|String|Name of the parent topic in the site to which the feed element belongs.|Optional|38.0|
|`topics`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|List of topics to assign to the feed element.|Required|38.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilitiesInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-feed-element-capabilities.md)

