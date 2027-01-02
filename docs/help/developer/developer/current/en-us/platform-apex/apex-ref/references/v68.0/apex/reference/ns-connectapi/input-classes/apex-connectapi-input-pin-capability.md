---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c13b1bbc75d7840c42a24f1e5fc13541dee3b6ce31482d198e27ff259e282bf
title: ConnectApi.PinCapabilityInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-pin-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-pin-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24065b40ac9264a775c07477fa25040f6cc125d7669797801d2549510025ae77
products:
  - Salesforce Platform
---

# ConnectApi.PinCapabilityInput

Pin or unpin a feed element to a feed.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`entityId`|String|ID of the entity to pin or unpin. In version 41.0 and later, `entityId` must be a feed item ID. In version 41.0–42.0, only one feed item can be pinned per feed. In version 43.0 and later, three feed items can be pinned per feed.|Required|41.0|
|`isPinned`|Boolean|Specifies whether to pin (`true`) or unpin (`false`) the entity.|Required|41.0|

