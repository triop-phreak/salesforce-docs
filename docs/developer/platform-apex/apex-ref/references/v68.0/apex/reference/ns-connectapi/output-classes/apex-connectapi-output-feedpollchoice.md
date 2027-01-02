---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f931ff7be4f56b6590889edfc6472464172a6826e9e5a22ac17b3d6c8b728160
title: ConnectApi.FeedPollChoice
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-feedpollchoice.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feedpollchoice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b879efee7cbff5b6fcddd34703ea3fdaef8e65d8e30c5f8ee4482033840a5002
products:
  - Salesforce Platform
---

# ConnectApi.FeedPollChoice

Feed poll choice.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`id`|String|Poll choice ID.|28.0|
|`position`|Integer|The location in the poll where this poll choice exists. The first poll choice starts at 1.|28.0|
|`text`|String|Label text associated with the poll choice.|28.0|
|`voteCount`|Integer|Total number of votes for this poll choice.|28.0|
|`voteCountRatio`|Double|The ratio of total number of votes for this poll choice to all votes cast in the poll. Multiply the ratio by 100 to get the percentage of votes cast for this poll choice.|28.0|

**See Also**  


-   [ConnectApi.PollCapability](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-poll-capability.md)

