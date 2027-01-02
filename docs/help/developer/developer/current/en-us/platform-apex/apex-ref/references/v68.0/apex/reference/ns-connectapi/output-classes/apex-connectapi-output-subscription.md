---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9186cb8f84b1a38a057f24f90352b0a817aadc5ec7bf7b92cf2c652f3f095f3e
title: ConnectApi.Subscription
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-subscription.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-subscription.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fc74659eee1c83eef92e44c247d24a1aaa02a6e21677ad6cc626694bd739a7d
products:
  - Salesforce Platform
---

# ConnectApi.Subscription

Subscription.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`community`|[`ConnectApi.​​Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md)|Information about the Experience Cloud site in which the subscription exists.|28.0|
|`id`|String|Subscription’s 18–character ID.|28.0|
|`subject`|[`ConnectApi.Actor`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-actor.md)|Information about the parent, that is, the thing or person being followed.|28.0|
|`subscriber`|[`ConnectApi.Actor`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-actor.md)|Information about the subscriber, that is, the person following this item.|28.0|
|`url`|String|Connect REST API URL to this specific subscription.|28.0|

**See Also**  


-   [ConnectApi.FollowerPage](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-follower-page.md)
-   [ConnectApi.FollowingPage](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-following-page.md)

