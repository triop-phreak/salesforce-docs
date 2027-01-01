---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a3737076fc999511a91e5cac34fb0f8074958a786551c97bc3d627201ca8e870
title: ConnectApi.ManagedTopicPositionInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_managed_topic_position.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_managed_topic_position.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5327c4f91a08736f8ac1d0919996e427fa74930fc6c90fce68b0d75dd487df95
description: Relative position of a managed topic.
---
# ConnectApi.ManagedTopicPositionInput

Relative position of a managed topic.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| managedTopicId | String | ID of existing managed topic. | Required | 32.0 |
| position | Integer | Relative position of the managed topic, indicated by zero-indexed, ascending whole numbers. | Required | 32.0 |

#### See Also

- [ConnectApi.ManagedTopicPositionCollectionInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_managed_topic_position_collection.htm "A collection of relative positions of managed topics.")