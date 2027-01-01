---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 21fffe3fb471efe9273c7272fb7524fec5b1bef72bcc1b3b3a82b01ec2041ab1
title: ConnectApi.ChatterActivitySummary
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_chatter_activity_summary.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_chatter_activity_summary.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4835cfdb39d1bf5e779bf459413bd0b83cdfde33f1106c4108215ff9ea44260e
description: Summary of Chatter activity.
---
# ConnectApi.ChatterActivitySummary

Summary of Chatter activity.

Subclass of [ConnectApi.UserFeedEntityActivitySummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_feed_entity_activity_summary.htm "User feed entity activity summary.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| commentCount | Integer | Total number of comments in the org or site made by the user. | 42.0 |
| commentReceived​Count | Integer | Total number of comments in the org or site received by the user. | 42.0 |
| likeReceived​Count | Integer | Total number of likes and upvotes (in version 45.0 and later) on posts and comments in the org or site received by the user. | 42.0 |
| postCount | Integer | Total number of posts in the org or site made by the user. | 42.0 |