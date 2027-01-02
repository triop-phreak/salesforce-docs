---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84d9d9187a6c77f10995bdf9040a6987a996a8c1d03c7a391a3c118acd278440
title: ConnectApi.Vote
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-vote.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-vote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29a0795f55ec3cb5f0ac07b3c8f8f84a119812647728cc22e66a2ada54bb7873
products:
  - Salesforce Platform
---

# ConnectApi.Vote

An upvote or downvote on a feed element or comment.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`type`|[`ConnectApi.​UpDownVoteValue`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiupdownvotevalue)|Type of vote for a feed element or comment.<ul><li>`Down`</li><li>`Up`</li></ul>|42.0|
|`user`|[`ConnectApi.​UserSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md#connectapiusersummary)|User who voted on the feed element or comment.|42.0|
|`votedItem`|[`ConnectApi.​Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md#connectapireference)|Reference to the feed element or comment that was voted on.|42.0|

**See Also**  


-   [ConnectApi.VotePage](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-vote-collection.md)

