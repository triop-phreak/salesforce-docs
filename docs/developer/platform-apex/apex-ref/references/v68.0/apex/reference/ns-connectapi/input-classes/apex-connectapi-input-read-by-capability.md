---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8c4067d6e86baa69f954dc8b101a8d13e6b72b19526471565576b5a5bf25323
title: ConnectApi.ReadByCapabilityInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-read-by-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-read-by-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bdd24b6b4e8b78959eaa2e9f71477c75c67d8f7ea9d8bea119a0716c94e4454
products:
  - Salesforce Platform
---

# ConnectApi.ReadByCapabilityInput

Mark feed elements as read by the context user.

This class is a subclass of [ConnectApi.FeedElementCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feed-element-capability.md#connectapifeedelementcapabilityinput).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`isReadByMe`|Boolean|Specifies to mark the feed element as read (`true`) for the context user.|Required|40.0|
|`lastReadDateByMe`|Datetime|Specifies the last date, in ISO 8601 format, when the feed element is marked as read for the context user. If you don’t specify a date or you specify a future date, the current system date is used.|Optional|40.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilitiesInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-feed-element-capabilities.md)

