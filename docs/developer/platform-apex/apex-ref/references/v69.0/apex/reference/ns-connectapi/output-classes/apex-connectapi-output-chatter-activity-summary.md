---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c90fa2a6ae99ec62b55e426247ab39df9e499f915592086a7d78e8cdfa76968a
title: ConnectApi.ChatterActivitySummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-chatter-activity-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-chatter-activity-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69451821a49e96561bcb4dce06cecd871cd98c0f4632888fd31a6782b216822b
products:
  - Salesforce Platform
---

# ConnectApi.ChatterActivitySummary

Summary of Chatter activity.

Subclass of [ConnectApi.UserFeedEntityActivitySummary](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-feed-entity-activity-summary.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`commentCount`|Integer|Total number of comments in the org or site made by the user.|42.0|
|`commentReceived​Count`|Integer|Total number of comments in the org or site received by the user.|42.0|
|`likeReceived​Count`|Integer|Total number of likes and upvotes (in version 45.0 and later) on posts and comments in the org or site received by the user.|42.0|
|`postCount`|Integer|Total number of posts in the org or site made by the user.|42.0|

