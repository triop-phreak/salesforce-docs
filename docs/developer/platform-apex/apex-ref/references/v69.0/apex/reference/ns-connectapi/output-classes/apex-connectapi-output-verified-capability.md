---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0a163045b9f4e056a86c8a3ad5224bbffefec443e3e5e320a98a2722b9ed64c
title: ConnectApi.VerifiedCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-verified-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-verified-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46848878093ba9bf3a2c19fd738b23f1cbb911bc5d520285f0c438839e3584e8
products:
  - Salesforce Platform
---

# ConnectApi.VerifiedCapability

If a comment has this capability, users with permission can mark it as verified or unverified.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`isVerifiableByMe`|Boolean|Specifies whether the context user has permission to mark comments as verified or unverified (`true`) or not (`false`).|41.0|
|`isVerified`|Boolean|Specifies whether the comment is marked as verified (`true`) or not (`false`).|41.0|
|`isVerifiedBy​Anonymized`|Boolean|Specifies whether the comment is marked as verified by an anonymous user (`true`) or not (`false`). If the comment has never been marked as verified or unverified, `null`. Also `null` if the context user doesn’t have permission to mark comments as verified or unverified.|43.0|
|`lastVerifiedByUser`|[`ConnectApi.UserSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md)|User who last marked the comment as verified or unverified, otherwise `null`. Also `null` if the context user doesn’t have permission to mark comments as verified or unverified.|41.0|
|`lastVerifiedDate`|Datetime|Date when the comment was last marked as verified or unverified, otherwise `null`. Also `null` if the context user doesn’t have permission to mark comments as verified or unverified.|41.0|

**See Also**  


-   [ConnectApi.CommentCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-comment-capabilities.md)

