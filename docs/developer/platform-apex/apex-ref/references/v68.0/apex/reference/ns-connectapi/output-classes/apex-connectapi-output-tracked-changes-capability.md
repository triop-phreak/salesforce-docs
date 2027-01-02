---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca63833a0fff4931e10083eedc78bd76fa32b9f7312b7409c29d83398ec1449d
title: ConnectApi.TrackedChangesCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-tracked-changes-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-tracked-changes-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7b5101b71f97e895df7b15af2434d127518a7de13f6954d18f615fb0c586546
products:
  - Salesforce Platform
---

# ConnectApi.TrackedChangesCapability

If a feed element has this capability, it contains all changes to a record for a single tracked change event.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`changes`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​TrackedChangeItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-trackedchangeitem.md#connectapitrackedchangeitem)>|Collection of feed tracked changes.|32.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

