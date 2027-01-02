---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b38a5fb27d598ff57e9820b122312f412b84e5a1c549f27d13675989a98e77e
title: ConnectApi.DirectMessageCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-direct-message-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-direct-message-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26b29eaccdb65a4d5f35fa0774cc713705676073793f13e07aebc3988c846732
products:
  - Salesforce Platform
---

# ConnectApi.DirectMessageCapability

If a feed element has this capability, it’s a direct message.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`memberChanges`|[`ConnectApi.DirectMessageMemberActivityPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-direct-message-membership-activity-collection.md)|Member activities of the direct message, with the most recent activity first.|40.0|
|`members`|[`ConnectApi.​DirectMessage​MemberPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-direct-message-member-collection.md#connectapidirectmessagememberpage)|Members included in the direct message.|39.0|
|`originalMembers`|[`ConnectApi.​DirectMessage​MemberPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-direct-message-member-collection.md#connectapidirectmessagememberpage)|Original members of the direct message.|40.0|
|`subject`|String|Subject of the direct message.|39.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

