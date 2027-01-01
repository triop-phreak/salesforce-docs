---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 984bc6e56469040f5bffef2fe4f59e1e93b6bdce0a4e4d66ade1a4d9c88ce742
title: ConnectApi.FeedPollChoice
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_FeedPollChoice.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_FeedPollChoice.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e69443d4476a3d6d8c374c15a1354c6078818e136fa68114a60e06b980b806da
description: Feed poll choice.
---
# ConnectApi.FeedPollChoice

Feed poll choice.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| id | String | Poll choice ID. | 28.0 |
| position | Integer | The location in the poll where this poll choice exists. The first poll choice starts at 1. | 28.0 |
| text | String | Label text associated with the poll choice. | 28.0 |
| voteCount | Integer | Total number of votes for this poll choice. | 28.0 |
| voteCountRatio | Double | The ratio of total number of votes for this poll choice to all votes cast in the poll. Multiply the ratio by 100 to get the percentage of votes cast for this poll choice. | 28.0 |

#### See Also

- [ConnectApi.PollCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_poll_capability.htm "If a feed element has this capability, it includes a poll.")