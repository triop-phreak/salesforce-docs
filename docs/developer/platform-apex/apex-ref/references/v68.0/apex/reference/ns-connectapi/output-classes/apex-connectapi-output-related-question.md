---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aecd445c29b4e95e81d7335e168866b7debf5a2ad573078a3f054e9cb70e0d28
title: ConnectApi.RelatedQuestion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-related-question.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-related-question.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c91f7ea0f7ed250e32fd033d7175fa278bb6be5621f9010b8441ef885fdc7ff2
products:
  - Salesforce Platform
---

# ConnectApi.RelatedQuestion

A related question.

Subclass of [ConnectApi.RelatedFeedPost](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-related-feed-post.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`hasBestAnswer`|Boolean|Indicates whether the question has a best answer.|37.0|
|`interactions`|[`ConnectApi.InteractionsCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-interactions-capability.md)|The number of individual views, likes, and comments on a question.|38.0|

