---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 07771681d110290efc43e4e1085685d43ae0c5a27cb16890380f232543d72065
title: ConnectApi.TopicEndorsement
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_topicendorsement.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_topicendorsement.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8aba68805d893aa422f1ed8d202b28866e375bee7d496801cf8814b9eb5aa1de
description: Represents one user endorsing another user for a single topic.
---
# ConnectApi.TopicEndorsement

Represents one user endorsing another user for a single topic.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| endorsee | [ConnectApi.​User​Summary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_summary.htm "User summary.") | User being endorsed. | 30.0 |
| endorsementId | String | 18-character ID of the endorsement record. | 30.0 |
| endorser | [ConnectApi.​User​Summary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_summary.htm "User summary.") | User performing the endorsement. | 30.0 |
| topic | [ConnectApi.​Topic](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_topic.htm "Topic.") | Topic the user is being endorsed for. | 30.0 |
| url | String | URL to the resource for the endorsement record. | 30.0 |