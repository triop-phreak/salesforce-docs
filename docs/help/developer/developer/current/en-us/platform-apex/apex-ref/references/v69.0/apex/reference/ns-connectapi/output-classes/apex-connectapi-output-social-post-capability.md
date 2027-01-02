---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f8e71318db7ade13f3754c7e08031e8d6c69779a774e6bfc7c4ebc9e31642d8
title: ConnectApi.SocialPostCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-social-post-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-social-post-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1ac312d88cdf3114584628be97b016f4bcafa8dc01ffd56e0b88376103dc1d6
products:
  - Salesforce Platform
---

# ConnectApi.SocialPostCapability

If a feed element has this capability, it can interact with a social post on a social network.

Subclass of [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capabilities.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`author`|[`ConnectApi.SocialAccount`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-social-account.md)|Social account that authored the social post.|36.0|
|`content`|String|Content body of the social post.|36.0|
|`deletedBy`|[`ConnectApi.UserSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md)|User who deleted the social post.|38.0|
|`hiddenBy`|[`ConnectApi.UserSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md)|User who hid the social post.|41.0|
|`icon`|[`ConnectApi.Icon`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-icon.md)|Icon of the social network.|36.0|
|`id`|String|ID associated with the social post Salesforce record.|36.0|
|`isOutbound`|Boolean|If `true`, the social post originated from the Salesforce application.|36.0|
|`likedBy`|String|External social account who liked the social post.|40.0|
|`messageType`|[`ConnectApi.​SocialPost​MessageType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisocialpostmessagetype)|Message type of the social post. Values are:<ul><li>`Comment`</li><li>`Direct`</li><li>`Post`</li><li>`PrivateMessage`</li><li>`Reply`</li><li>`Retweet`</li><li>`Tweet`</li></ul>|38.0|
|`name`|String|Title or heading of the social post.|36.0|
|`postUrl`|String|External URL to the social post on the social network.|36.0|
|`provider`|[`ConnectApi.​SocialNetwork​Provider`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisocialnetworkprovider)|Social network that this social post belongs to. Values are:<ul><li>`Facebook`</li><li>`GooglePlus`</li><li>`Instagram`</li><li>`InstagramBusiness`</li><li>`KakaoTalk`</li><li>`Kik`</li><li>`Line`</li><li>`LinkedIn`</li><li>`Messenger`</li><li>`Other`</li><li>`Pinterest`</li><li>`QQ`</li><li>`Rypple`</li><li>`SinaWeibo`</li><li>`SMS`</li><li>`Snapchat`</li><li>`Telegram`</li><li>`Twitter`</li><li>`VKontakte`</li><li>`WeChat`</li><li>`WhatsApp`</li><li>`YouTube`</li></ul>|36.0|
|`recipient`|[`ConnectApi.SocialAccount`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-social-account.md)|Social account that is the recipient of the social post.|36.0|
|`recipientId`|String|ID of the recipient of the social post.|38.0|
|`reviewScale`|Double|Review scale of the social post.|40.0|
|`reviewScore`|Double|Review score of the social post.|40.0|
|`status`|[`ConnectApi.SocialPostStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-social-post-status.md)|Status of the social post.|36.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

