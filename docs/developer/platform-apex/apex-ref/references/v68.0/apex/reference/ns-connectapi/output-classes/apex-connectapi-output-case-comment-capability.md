---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3e52da572461572dc0278a65c4146cbd17439e245d0aa4ccf7b088535458b15
title: ConnectApi.CaseCommentCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-case-comment-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-case-comment-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 244a9fab4e77235f1100c5e4cdab8ae22519313d7f1ba2a2afdf6061e4d57633
products:
  - Salesforce Platform
---

# ConnectApi.CaseCommentCapability

If a feed element has this capability, it has a case comment on the case feed.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`actorType`|[`ConnectApi.​CaseActorType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicaseactortype)|Specifies the type of user who made the comment.|32.0|
|`createdBy`|[`ConnectApi.Actor`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-actor.md#connectapiactor)|Information about the user who created the comment.|32.0|
|`createdDate`|Datetime|ISO 8601 date string, for example, 2011-02-25T18:24:31.000Z.|32.0|
|`eventType`|[`ConnectApi.​CaseComment​EventType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicasecommenteventtype)|Specifies an event type for a comment in the case feed.|32.0|
|`id`|String|18-character ID of case comment.|32.0|
|`published`|Boolean|Specifies whether the comment has been published.|32.0|
|`text`|String|Text of the case comment.|32.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

