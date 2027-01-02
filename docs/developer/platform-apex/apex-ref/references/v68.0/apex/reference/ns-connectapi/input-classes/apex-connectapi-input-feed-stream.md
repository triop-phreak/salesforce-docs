---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad21bba118b38587b03c1ae39741db480be0d4c538098d8ea74a1fd9867acf69
title: ConnectApi.ChatterStreamInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-feed-stream.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feed-stream.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a2477ac5e512f572dc26b7272067ff630c371956ec45746c0c091c9bb114e2d
products:
  - Salesforce Platform
---

# ConnectApi.ChatterStreamInput

A Chatter feed stream.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`description`|String|Description of the stream, up to 1,000 characters.|Optional|39.0|
|`name`|String|Name of the stream, up to 120 characters.|Required when creating a stream<br/>Optional when updating a stream|39.0|
|`subscriptions​ToAdd`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​Stream​Subscription​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-stream-subscription.md#connectapistreamsubscriptioninput)>|List of up to 25 entities whose feeds are included in the stream.<br/>Adding an entity that is already added results in no operation. Including the same entity in `subscriptionsToAdd` and `subscriptionsToRemove` results in no operation.|Optional|39.0|
|`subscriptions​ToRemove`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​Stream​Subscription​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-stream-subscription.md#connectapistreamsubscriptioninput)>|List of entities whose feeds are removed from the stream.<br/>Removing an entity that is already removed results in no operation. Including the same entity in `subscriptionsToAdd` and `subscriptionsToRemove` results in no operation.|Optional when updating a stream<br/>Not supported when creating a stream|39.0|

