---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 438b59541a3a74c67bc339b1ad10664ceb9a837a31174e269c0000a561883a41
title: ConnectApi.VotePage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-vote-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-vote-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ada4f2dea632aa530225bb57c743a6de93bf991dcd13b98c51218867c8a1044d
products:
  - Salesforce Platform
---

# ConnectApi.VotePage

A page of upvotes or downvotes on a feed element or comment.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currentPageToken`|Integer|Token identifying the current page.|42.0|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|42.0|
|`items`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​Vote`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-vote.md#connectapivote)>|Collection of users and their upvotes or downvotes.<br/>Upvotes include likes and upvotes. For example, if a post receives five likes and three upvotes, the number of upvotes is eight. For this reason, the collection of users and their upvotes also includes users who liked the post or comment. If a user both liked and upvoted a post, they appear only once in the collection.|42.0|
|`nextPageToken`|Integer|Token identifying the next page, or `null` if there isn’t a next page.|42.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|42.0|
|`previousPageToken`|Integer|Token identifying the previous page, or `null` if there isn’t a previous page.|42.0|
|`previousPageUrl`|String|Connect REST API URL identifying the previous page, or `null` if there isn’t a previous page.|42.0|
|`total`|Long|Total number of upvotes or downvotes for the feed element or comment.<br/>The number of upvotes includes the number of likes and upvotes. For example, if a post receives five likes and three upvotes, the total number of upvotes is eight. If a user both liked and upvoted a post, we count that as two upvotes.|42.0|

